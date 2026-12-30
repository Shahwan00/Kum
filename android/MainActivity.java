package com.akademiyaezidi.kum;

import android.Manifest;
import android.app.Activity;
import android.content.*;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.*;
import android.view.*;
import android.webkit.*;
import android.widget.*;
import java.io.*;
import java.util.*;

public final class MainActivity extends Activity {
    private static final String ORIGIN="https://appassets.androidplatform.net";
    private WebView web;
    private ValueCallback<Uri[]> picker;
    private PermissionRequest permission;
    private boolean imageOnly;
    private Button retry;

    private boolean trusted(Uri uri) {
        return uri!=null && "https".equals(uri.getScheme()) &&
            "appassets.androidplatform.net".equals(uri.getAuthority());
    }
    private WebResourceResponse asset(Uri uri) {
        String path=uri.getPath();
        if (path!=null && path.matches("/[a-zA-Z0-9_-]+\\.(html|css|js)")) {
            String type=path.endsWith(".js")?"application/javascript":
                path.endsWith(".css")?"text/css":"text/html";
            try {
                return new WebResourceResponse(type,"UTF-8",getAssets().open(path.substring(1)));
            } catch (IOException ignored) {}
        }
        return new WebResourceResponse("text/plain","UTF-8",404,"Not Found",
            Collections.emptyMap(),new ByteArrayInputStream(new byte[0]));
    }

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        FrameLayout root=new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(7,27,22));
        web=new WebView(this);
        web.setBackgroundColor(Color.rgb(7,27,22));
        root.addView(web);
        retry=new Button(this);
        retry.setText("تعذّر الاتصال · إعادة المحاولة");
        retry.setVisibility(View.GONE);
        retry.setOnClickListener(v->{retry.setVisibility(View.GONE);web.reload();});
        root.addView(retry,new FrameLayout.LayoutParams(-2,-2,Gravity.TOP|Gravity.CENTER_HORIZONTAL));
        if(Build.VERSION.SDK_INT>=30){
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener((v,insets)->{
                android.graphics.Insets i=insets.getInsets(WindowInsets.Type.systemBars()|
                    WindowInsets.Type.displayCutout()|WindowInsets.Type.ime());
                v.setPadding(i.left,i.top,i.right,i.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        setContentView(root);
        WebSettings settings=web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setMediaPlaybackRequiresUserGesture(false);
        web.setWebViewClient(new WebViewClient(){
            @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest req){
                if(trusted(req.getUrl())) return asset(req.getUrl());
                return null;
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest req){
                Uri uri=req.getUrl();
                if(trusted(uri)) return false;
                if(req.isForMainFrame() && req.hasGesture() && "https".equals(uri.getScheme())){
                    try{startActivity(new Intent(Intent.ACTION_VIEW,uri));}
                    catch(ActivityNotFoundException ignored){}
                }
                return true;
            }
            @Override public void onReceivedError(WebView v,WebResourceRequest r,WebResourceError e){
                if(r.isForMainFrame() || r.getUrl().toString().contains("supabase-js"))
                    retry.setVisibility(View.VISIBLE);
            }
            @Override public void onReceivedHttpError(WebView v,WebResourceRequest r,WebResourceResponse e){
                if(r.isForMainFrame() || r.getUrl().toString().contains("supabase-js"))
                    retry.setVisibility(View.VISIBLE);
            }
        });
        web.setWebChromeClient(new WebChromeClient(){
            @Override public boolean onShowFileChooser(WebView v,ValueCallback<Uri[]> callback,
                    FileChooserParams params){
                if(!trusted(Uri.parse(String.valueOf(v.getUrl()))) || picker!=null) return false;
                picker=callback;
                String accepts=Arrays.toString(params.getAcceptTypes());
                imageOnly=accepts.contains("image") && !accepts.contains("video");
                Intent intent=new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType(imageOnly?"image/*":"*/*");
                if(!imageOnly)intent.putExtra(Intent.EXTRA_MIME_TYPES,new String[]{"image/*","video/*"});
                try{startActivityForResult(intent,10);}
                catch(ActivityNotFoundException e){picker=null;callback.onReceiveValue(null);}
                return true;
            }
            @Override public void onPermissionRequest(PermissionRequest r){
                if(!trusted(r.getOrigin()) || permission!=null){r.deny();return;}
                Set<String> needed=new LinkedHashSet<>();
                for(String resource:r.getResources()){
                    if(PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(resource))needed.add(Manifest.permission.CAMERA);
                    else if(PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(resource))needed.add(Manifest.permission.RECORD_AUDIO);
                    else {r.deny();return;}
                }
                needed.removeIf(p->checkSelfPermission(p)==PackageManager.PERMISSION_GRANTED);
                if(needed.isEmpty())r.grant(r.getResources());
                else {permission=r;requestPermissions(needed.toArray(new String[0]),11);}
            }
            @Override public void onPermissionRequestCanceled(PermissionRequest r){
                if(permission==r)permission=null;
            }
        });
        if(Build.VERSION.SDK_INT>=33)
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(0,this::back);
        if(state==null || web.restoreState(state)==null)web.loadUrl(ORIGIN+"/index.html");
    }
    @Override protected void onActivityResult(int code,int result,Intent data){
        super.onActivityResult(code,result,data);
        if(code!=10 || picker==null)return;
        Uri uri=result==RESULT_OK && data!=null?data.getData():null;
        Uri[] selected=null;
        if(uri!=null && "content".equals(uri.getScheme())){
            try{
                String mime=getContentResolver().getType(uri);
                if(mime!=null && (mime.startsWith("image/") || (!imageOnly && mime.startsWith("video/"))))
                    selected=new Uri[]{uri};
            }catch(SecurityException ignored){}
        }
        ValueCallback<Uri[]> cb=picker;picker=null;cb.onReceiveValue(selected);
    }
    @Override public void onRequestPermissionsResult(int code,String[] names,int[] results){
        super.onRequestPermissionsResult(code,names,results);
        if(code!=11 || permission==null)return;
        PermissionRequest r=permission;permission=null;
        for(int result:results)if(result!=PackageManager.PERMISSION_GRANTED){r.deny();return;}
        if(results.length>0 && trusted(Uri.parse(String.valueOf(web.getUrl()))))r.grant(r.getResources());
        else r.deny();
    }
    private void back(){
        if((ORIGIN+"/main.html").equals(web.getUrl()) || !web.canGoBack())finish();
        else web.goBack();
    }
    @Override public void onBackPressed(){back();}
    @Override protected void onSaveInstanceState(Bundle out){super.onSaveInstanceState(out);web.saveState(out);}
    @Override protected void onPause(){web.onPause();super.onPause();}
    @Override protected void onResume(){super.onResume();web.onResume();}
    @Override protected void onDestroy(){
        if(picker!=null)picker.onReceiveValue(null);
        if(permission!=null)permission.deny();
        web.destroy();super.onDestroy();
    }
}
