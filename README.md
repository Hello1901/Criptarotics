# 🔐 Criptarotics - Encryption & Decryption Platform
Site: https://hello1901.github.io/Criptarotics/

A comprehensive web-based platform for encoding, encrypting, and hashing text using 60 different cryptographic methods.

## 📋 Features

### 20 Encodings (reversible transformations — no secret key)

1. **Base64** — encodes binary → ASCII using 64-character alphabet (RFC 4648). 🔹
2. **Base32** — 32-character alphabet, good for case-insensitive contexts. 🔹  
3. **Base58** — bitcoin-style alphabet (no 0/O,I/l) to avoid ambiguous chars. 🔹
4. **Base85 / Ascii85** — denser than Base64; used in PostScript/PDF. 🔹
5. **Base62** — 0-9A-Za-z, often used for short ids. 🔹
6. **Base36** — 0-9A-Z, compact for human-friendly numeric IDs. 🔹
7. **Hex / Hexadecimal** — bytes → 0-9A-F text (very common). 🔹
8. **Binary (ASCII binary)** — represent bytes as 01000001 etc. 🔹
9. **Octal encoding** — old-school numeric representation. 🔹
10. **URL / Percent encoding** — encodes unsafe URL characters as %HH. 🔹
11. **Quoted-Printable (MIME)** — email-friendly encoding for mostly text. 🔹
12. **UUencode / uudec** — legacy email/binary encoding. 🔹
13. **Punycode** — encodes Unicode domain names to ASCII (xn-- form). 🔹
14. **HTML / XML entity encoding** — &amp;, &#x41; etc., for markup safety. 🔹
15. **UTF-8** — Unicode text encoding (variable-length bytes). 🔹
16. **UTF-16** — Unicode text encoding (16-bit code units). 🔹
17. **Morse code** — dits/dahs, human-readable historic encoding. 🔹
18. **ASCII** — original 7-bit text encoding. 🔹
19. **YAML/JSON string escaping** — textual escaping for data formats. 🔹
20. **Base91** — higher-density text encoding (less common but useful). 🔹

> **Note:** encodings are reversible without secret keys — they're for representation/transport, not secrecy.

### 20 Ciphers (how to encrypt/decrypt; I include key info)

#### Classical / Educational (good to learn — not secure for real secrets)

1. **Caesar Cipher** — simple letter shift (key = small integer shift). 🔹
2. **ROT13** — Caesar with shift 13; symmetric and trivially reversible. 🔹
3. **Atbash** — alphabet reversal substitution (no secret key beyond mapping). 🔹
4. **Vigenère Cipher** — polyalphabetic substitution using a keyword (key = keyword). 🔸
5. **Playfair Cipher** — digraph substitution using a 5×5 key square (key = keyword). 🔸
6. **Rail Fence (transposition)** — rearranges positions by rail count (key = number of rails). 🔹
7. **Columnar Transposition** — text columns permuted by key order (key = column permutation). 🔸
8. **Autokey Cipher** — Vigenère variant where key is extended by plaintext; key = initial keyword. 🔸

#### Modern / Practical (use these for real systems)

9. **AES (Advanced Encryption Standard)** — symmetric block cipher (block = 128 bits). Key: 128, 192, or 256-bit symmetric key. 🟢
10. **AES-GCM** — AES in Galois/Counter Mode; provides authenticated encryption (requires AES key + a unique nonce/IV per message). Key: AES key (128/256) + nonce (usually 96 bits). 🟢
11. **AES-CTR** — AES as stream cipher (requires AES key + unique nonce/IV). Use with a MAC. 🟢
12. **ChaCha20** — modern stream cipher (fast in software). Key: 256-bit symmetric key + 96-bit nonce; often used with Poly1305 for AEAD. 🟢
13. **ChaCha20-Poly1305** — AEAD combining ChaCha20 + Poly1305 MAC (key: 256-bit symmetric + nonce). 🟢
14. **Twofish** — symmetric block cipher (key sizes up to 256 bits); finalist to AES. 🟡
15. **Serpent** — symmetric block cipher (AES finalist candidate). 🟡
16. **Blowfish** — older symmetric block cipher (key: variable 32–448 bits) — okay for legacy; prefer modern alternatives. 🟡
17. **RSA** — asymmetric (public/private key pair). Key: modulus n (2048+ bits recommended today), public exponent e, private exponent d. Used for encryption and signatures (or to wrap symmetric keys). 🟢 (when used with modern padding like OAEP/PKCS#1 v2)
18. **ElGamal (asymmetric)** — public/private key system based on discrete logs; key: group parameters + private exponent. 🟡/🟢 depending on params.
19. **Elliptic Curve Cryptography (ECC)** — asymmetric keys over elliptic curves (e.g. Curve25519). Key: private scalar (~256 bits) and derived public point. Efficient and modern. 🟢
20. **Diffie–Hellman / ECDH** — key exchange (not encryption itself). Key: ephemeral/private scalar + public value; results in shared symmetric key. 🟢

#### Notes on modern usage:
- For real encryption use an AEAD mode (e.g., AES-GCM, ChaCha20-Poly1305) to get authenticity and confidentiality.
- Always manage nonces/IVs correctly: reuse is catastrophic for many algorithms.
- Keep symmetric keys secret; asymmetric public keys can be shared.

### 20 Hashes, KDFs, and MACs (one-way / authentication / password hashing)

*(I excluded famously broken cryptographic hashes like MD5 & SHA-1. For password storage prefer Argon2 / bcrypt / scrypt.)*

1. **SHA-256 (SHA-2 family)** — 256-bit output. General-purpose cryptographic hash. 🟢
2. **SHA-384 / SHA-512 (SHA-2)** — larger outputs (384/512 bits). 🟢
3. **SHA-3-256 / Keccak** — new SHA-3 family (sponge construction). 🟢
4. **BLAKE2b / BLAKE2s** — fast, secure hash family; BLAKE2b for 64-bit platforms. 🟢
5. **BLAKE3** — very fast, parallelizable, modern hash (recommended for speed-sensitive use). 🟢
6. **Argon2 (Argon2id)** — password hashing / KDF; keys/params: salt (random per password), memory cost, time cost, parallelism. 🟢
7. **bcrypt** — password hashing (cost factor). Input: salt + cost; produces stored hash string. 🟡/🟢 (older but still widely used)
8. **scrypt** — memory-hard KDF (salt + work/memory parameters). 🟢
9. **PBKDF2-HMAC-SHA256** — password-based KDF (salt + iteration count). 🟡/🟢 (still OK with high iterations)
10. **HKDF (HMAC-based KDF)** — key derivation using HMAC (requires an initial secret/key + salt/info). 🟢
11. **HMAC-SHA256** — message authentication code using a secret key and SHA-256 (requires secret key). 🟢
12. **Poly1305** — one-time MAC (used with ChaCha20-Poly1305); key: 256-bit one-time key (must be unique per message). 🟢
13. **SipHash** — fast keyed hash/MAC for short inputs (keyed 128-bit secret). 🟢 (used for hash table protections)
14. **Whirlpool** — 512-bit cryptographic hash (used in some apps). 🟡
15. **RIPEMD-160** — 160-bit hash (older, still used in some blockchains). 🟡
16. **Bcrypt/Argon2-based password storage pattern** — (salted + cost param) — see Argon2/bcrypt above. 🟢
17. **Skein** — SHA-3 candidate family; flexible output sizes. 🟡/🟢 depending on params.
18. **CRC32** — checksum for error-detection (not cryptographic). No key. 🔹
19. **Adler-32** — simple checksum (non-cryptographic). 🔹
20. **HMAC-BLAKE2** — keyed MAC using BLAKE2; combines speed + keyed integrity. 🟢

#### Notes on hashes:
- Plain hashes are not password storage best practice — use Argon2 / bcrypt / scrypt / PBKDF2 with good salt and parameters.
- For message authentication use HMAC or AEAD (e.g., AES-GCM, ChaCha20-Poly1305) instead of raw hashes.
- For KDFs (deriving keys from passwords) use memory-hard KDFs (Argon2, scrypt) when you can.

## 🚀 Usage

1. **Select Mode**: Toggle between Encode/Decode at the top left
2. **Choose Method**: Click on any method from the three categories
3. **Enter Text**: Type or paste your text in the input field
4. **Process**: Click the process button to get your result

## 🔧 Technical Implementation

### Encoding Methods (20 total)
All are reversible and don't use secret keys:

#### 1. Base64
**How it works:** Converts binary data into printable ASCII using 64 characters.  
**Encode:** Convert bytes → divide into 6-bit groups → map each to Base64 alphabet.  
**Decode:** Map characters back to 6-bit values → combine into original bytes.

#### 2. Base32
**How it works:** Same as Base64 but uses 32-character alphabet (A–Z, 2–7).  
**Encode:** Split data into 5-bit chunks → map to Base32 symbols.  
**Decode:** Reverse mapping → reconstruct bytes.

#### 3. Base58
**How it works:** Used in Bitcoin, excludes confusing characters (0, O, l, I).  
**Encode:** Convert bytes to integer → repeatedly divide by 58 → map remainders to alphabet.  
**Decode:** Reverse division → convert integer back to bytes.

#### 4. Base85 (Ascii85)
**How it works:** Represents 4 bytes as 5 ASCII chars.  
**Encode:** Take 4-byte blocks → treat as 32-bit integer → convert to 5 ASCII symbols.  
**Decode:** Reverse process → convert to binary.

#### 5. Hexadecimal
**How it works:** Each byte represented by two hex digits (00–FF).  
**Encode:** Convert byte values to hex pairs.  
**Decode:** Parse hex pairs back to bytes.

#### 6. Binary ASCII
**How it works:** Represents ASCII chars as binary digits (8 bits per char).  
**Encode:** Convert each char to its binary code.  
**Decode:** Group bits by 8 → convert to characters.

#### 7. URL Encoding
**How it works:** Non-safe URL characters replaced with % + hex code.  
**Encode:** Replace spaces with %20 and other symbols with %xx.  
**Decode:** Reverse %xx back to original bytes.

#### 8. HTML Entity Encoding
**How it works:** Replaces symbols with HTML entities.  
**Encode:** < → &lt;, > → &gt;, etc.  
**Decode:** Replace entities back to symbols.

#### 9. UUEncoding
**How it works:** Converts binary data to text for email transmission.  
**Encode:** Split into 45-byte lines → map 6-bit chunks to printable ASCII.  
**Decode:** Reverse process → output original bytes.

#### 10. Quoted-Printable
**How it works:** Encodes non-printable bytes as =XX (hex).  
**Encode:** Replace special chars with =xx.  
**Decode:** Convert =xx sequences back.

#### 11. Ascii Armor (PGP)
**How it works:** Wraps Base64 with headers/footers for safe transfer.  
**Encode:** Base64 + -----BEGIN ...----- wrapper.  
**Decode:** Remove wrapper + Base64 decode.

#### 12. yEnc
**How it works:** Adds 42 to byte values, wraps around 256.  
**Encode:** (byte + 42) mod 256.  
**Decode:** (byte - 42) mod 256.

#### 13. Bencoding
**How it works:** Used in torrents; encodes ints, lists, dicts with tokens.  
**Encode:** Write "i123e" for int, "l...e" for list, etc.  
**Decode:** Parse structure recursively.

#### 14. ASCII85 (Adobe)
**How it works:** Similar to Base85 but with different alphabet and compression rules.  
**Encode:** Same as Base85, Adobe variant.  
**Decode:** Reverse mapping.

#### 15. zBase32
**How it works:** Human-friendly Base32 variant.  
**Encode:** Same logic as Base32, different alphabet order.  
**Decode:** Use inverse alphabet mapping.

#### 16. Crockford Base32
**How it works:** Avoids ambiguous chars; adds checksum support.  
**Encode:** Base32-like mapping.  
**Decode:** Validate optional checksum.

#### 17. Decimal ASCII
**How it works:** Represents chars as decimal ASCII codes.  
**Encode:** Convert chars to 3-digit numbers (e.g. A → 065).  
**Decode:** Reverse conversion.

#### 18. Base91
**How it works:** More efficient than Base64; uses 91 characters.  
**Encode:** Accumulate bits into buffer → extract 13 or 14-bit chunks → map to 2 chars.  
**Decode:** Reverse bit buffer reconstruction.

#### 19. Base100
**How it works:** Uses emoji or 100 printable symbols to represent bytes.  
**Encode:** Map each byte to one emoji.  
**Decode:** Reverse lookup.

#### 20. Base4096
**How it works:** Encodes binary into 4096-character alphabet (e.g. Chinese chars).  
**Encode:** 12-bit chunks → map to character.  
**Decode:** Reverse mapping.

### Ciphers (20 total)
All reversible; some require keys:

#### 1. Caesar Cipher
**Key:** Shift value (1–25).  
**Encrypt:** Shift each letter by key.  
**Decrypt:** Shift backward by key.

#### 2. Vigenère Cipher
**Key:** Word or phrase.  
**Encrypt:** Add key letter positions (mod 26).  
**Decrypt:** Subtract key positions.

#### 3. ROT13
**Key:** None (fixed shift 13).  
**Encrypt/Decrypt:** Same operation.

#### 4. Atbash
**Key:** None (reverses alphabet).  
**Encrypt/Decrypt:** A↔Z, B↔Y, etc.

#### 5. Affine Cipher
**Key:** a, b where gcd(a,26)=1.  
**Encrypt:** (ax + b) mod 26.  
**Decrypt:** a⁻¹(y - b) mod 26.

#### 6. Playfair Cipher
**Key:** 5×5 letter square.  
**Encrypt:** Pairs of letters encoded using matrix rules.  
**Decrypt:** Reverse rules.

#### 7. Rail Fence Cipher
**Key:** Number of rails.  
**Encrypt:** Write diagonally; read row by row.  
**Decrypt:** Reconstruct zigzag.

#### 8. Columnar Transposition
**Key:** Column order.  
**Encrypt:** Write in grid; read columns by key order.  
**Decrypt:** Reverse rearrangement.

#### 9. Scytale Cipher
**Key:** Rod diameter (length per wrap).  
**Encrypt:** Write in columns; read by rows.  
**Decrypt:** Reverse reading order.

#### 10. Autokey Cipher
**Key:** Keyword + plaintext.  
**Encrypt:** Use running key to shift.  
**Decrypt:** Recover key from text.

#### 11. Hill Cipher
**Key:** n×n invertible matrix.  
**Encrypt:** Multiply vectors mod 26.  
**Decrypt:** Multiply by inverse matrix mod 26.

#### 12. Enigma Cipher
**Key:** Rotor positions, plugboard settings.  
**Encrypt:** Signal passes rotors → reflector → back.  
**Decrypt:** Same settings, same process.

#### 13. AES (Advanced Encryption Standard)
**Key:** 128, 192, or 256 bits.  
**Encrypt:** Substitute–permute network with rounds.  
**Decrypt:** Reverse round sequence.

#### 14. DES (Data Encryption Standard)
**Key:** 56 bits.  
**Encrypt:** Feistel structure with 16 rounds.  
**Decrypt:** Same structure reversed.

#### 15. 3DES (Triple DES)
**Key:** 112 or 168 bits.  
**Encrypt:** EDE (Encrypt–Decrypt–Encrypt).  
**Decrypt:** DED.

#### 16. Blowfish
**Key:** 32–448 bits.  
**Encrypt:** Feistel network with key expansion.  
**Decrypt:** Reverse Feistel process.

#### 17. Twofish
**Key:** 128–256 bits.  
**Encrypt:** 16 Feistel rounds with key-dependent S-boxes.  
**Decrypt:** Reverse rounds.

#### 18. ChaCha20
**Key:** 256 bits + nonce.  
**Encrypt:** Generate keystream; XOR with plaintext.  
**Decrypt:** XOR again with same stream.

#### 19. RSA
**Key:** Public (n, e) / Private (n, d).  
**Encrypt:** c = mᵉ mod n.  
**Decrypt:** m = cᵈ mod n.

#### 20. ECC (Elliptic Curve Cryptography)
**Key:** Curve parameters + private scalar.  
**Encrypt:** Use curve point multiplication.  
**Decrypt:** Use inverse multiplication.

### Hash Functions (20 total)
All one-way — cannot decrypt:

#### 1. MD5
**Key:** None.  
**Hash:** Processes data in 512-bit blocks → 128-bit digest.

#### 2. SHA-1
**Key:** None.  
**Hash:** 160-bit digest.

#### 3. SHA-256
**Key:** None.  
**Hash:** 256-bit digest (modern standard).

#### 4. SHA-512
**Key:** None.  
**Hash:** 512-bit digest.

#### 5. SHA3-256
**Key:** None.  
**Hash:** Sponge function (Keccak).

#### 6. SHA3-512
**Key:** None.  
**Hash:** Wider version of SHA3.

#### 7. BLAKE2b
**Key:** Optional key.  
**Hash:** 512-bit digest; faster than SHA.

#### 8. BLAKE2s
**Key:** Optional key.  
**Hash:** 256-bit digest.

#### 9. BLAKE3
**Key:** Optional key.  
**Hash:** Tree-based parallel hashing.

#### 10. RIPEMD-160
**Key:** None.  
**Hash:** 160-bit digest.

#### 11. Whirlpool
**Key:** None.  
**Hash:** 512-bit digest; AES-based structure.

#### 12. Tiger
**Key:** None.  
**Hash:** 192-bit digest.

#### 13. HMAC-SHA256
**Key:** Secret key.  
**Hash:** Hash-based message authentication code using SHA256.

#### 14. HMAC-SHA512
**Key:** Secret key.  
**Hash:** Larger version of above.

#### 15. HMAC-BLAKE2
**Key:** Secret key.  
**Hash:** HMAC using BLAKE2.

#### 16. PBKDF2
**Key:** Password + salt.  
**Hash:** Repeated HMAC iterations → derived key.

#### 17. scrypt
**Key:** Password + salt.  
**Hash:** Memory-hard KDF.

#### 18. Argon2
**Key:** Password + salt.  
**Hash:** Modern memory-hard KDF (recommended).

#### 19. CRC32
**Key:** None.  
**Hash:** 32-bit checksum (not secure).

#### 20. SHAKE128 / SHAKE256
**Key:** None.  
**Hash:** Variable-length output from SHA3.

## 🎨 Design

The platform features a modern, responsive design with:
- Custom color palette: #F3E2D4, #C5B0CD, #415E72, #17313E
- Smooth animations and transitions
- Dropdown sections for organized method selection
- Single-selection checkbox system
- Real-time mode switching between encode/decode

## ⚠️ Security Notice

This is an educational tool. For production cryptography:
- Use established, audited libraries
- Never implement your own cryptographic algorithms
- Always use proper key management
- Consider authenticated encryption (AEAD) modes
- Keep cryptographic libraries updated

## 🏷️ License

© 2024 Criptarotics All rights reserved.  
This software is protected by copyright law. Unauthorized reproduction, distribution, or modification is strictly prohibited.  
Licensed exclusively to the original user.

---

**Made by: DOMINIK**  
*Powered by CountKit2*
