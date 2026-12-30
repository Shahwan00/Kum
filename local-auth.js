// Device-local sign-in only. Never copy a password into the public profile.
const localAuth = {
  async derive(password, salt) {
    if (!globalThis.crypto?.subtle) throw new Error("HTTPS required");
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password),
      "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({
      name: "PBKDF2", hash: "SHA-256", salt: new Uint8Array(salt), iterations: 600000
    }, key, 256);
    return btoa(String.fromCharCode(...new Uint8Array(bits)));
  },

  saveAccount(profile, auth, loggedIn = false) {
    const keys = ["dtmdAuth", "dtmdLoggedIn"];
    const previous = keys.map(key => localStorage.getItem(key));
    try {
      if (auth) localStorage.setItem(keys[0], JSON.stringify(auth));
      if (loggedIn) localStorage.setItem(keys[1], "true");
      localStorage.setItem("dtmdProfile", JSON.stringify(profile));
    } catch (error) {
      keys.forEach((key, i) => {
        if (previous[i] === null) localStorage.removeItem(key);
        else localStorage.setItem(key, previous[i]);
      });
      throw error;
    }
  },

  async create(email, password) {
    const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)));
    return {email, salt, hash: await this.derive(password, salt)};
  },

  async matches(auth, password) {
    if (auth.hash) return auth.hash === await this.derive(password, auth.salt);
    return typeof auth.password === "string" && auth.password === password;
  }
};
