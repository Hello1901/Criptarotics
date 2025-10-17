// Global state
let currentMode = 'decode'; // 'encode' or 'decode'
let selectedMethod = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    updateUI();
});

// Toggle between encode and decode modes
function toggleMode() {
    const toggle = document.getElementById('modeToggle');
    const inputLabel = document.getElementById('inputLabel');
    const resultLabel = document.getElementById('resultLabel');
    const processBtn = document.getElementById('processText');
    
    toggle.classList.toggle('encode');
    
    if (toggle.classList.contains('encode')) {
        currentMode = 'encode';
        inputLabel.textContent = 'Enter text to encode:';
        resultLabel.textContent = 'Encoded result:';
        if (selectedMethod) {
            processBtn.textContent = `ENCODE WITH ${getMethodDisplayName(selectedMethod)}`;
        }
    } else {
        currentMode = 'decode';
        inputLabel.textContent = 'Enter text to decode:';
        resultLabel.textContent = 'Decoded result:';
        if (selectedMethod) {
            processBtn.textContent = `DECODE WITH ${getMethodDisplayName(selectedMethod)}`;
        }
    }
}

// Toggle section visibility
function toggleSection(sectionId) {
    const list = document.getElementById(sectionId + '-list');
    const toggle = document.getElementById(sectionId + '-toggle');
    
    list.classList.toggle('open');
    toggle.classList.toggle('open');
}

// Select a cryptographic method
function selectMethod(methodId) {
    // Uncheck all other checkboxes
    const allCheckboxes = document.querySelectorAll('.method-checkbox');
    allCheckboxes.forEach(cb => {
        if (cb.id !== methodId) {
            cb.checked = false;
        }
    });
    
    // Toggle the clicked checkbox
    const checkbox = document.getElementById(methodId);
    checkbox.checked = !checkbox.checked;
    
    // Update selected method
    if (checkbox.checked) {
        selectedMethod = methodId;
    } else {
        selectedMethod = null;
    }
    
    updateUI();
}

// Update UI based on current state
function updateUI() {
    const processBtn = document.getElementById('processBtn');
    const processText = document.getElementById('processText');
    
    if (selectedMethod) {
        processBtn.disabled = false;
        const action = currentMode === 'encode' ? 'ENCODE' : 'DECODE';
        const methodName = getMethodDisplayName(selectedMethod);
        processText.textContent = `${action} WITH ${methodName}`;
    } else {
        processBtn.disabled = true;
        processText.textContent = 'Select a method first';
    }
}

// Get display name for a method
function getMethodDisplayName(methodId) {
    const methodNames = {
        // Encodings
        'base64': 'BASE64',
        'base32': 'BASE32',
        'base58': 'BASE58',
        'base85': 'BASE85',
        'base62': 'BASE62',
        'base36': 'BASE36',
        'hex': 'HEX',
        'binary': 'BINARY',
        'octal': 'OCTAL',
        'url': 'URL ENCODING',
        'quoted_printable': 'QUOTED-PRINTABLE',
        'uuencode': 'UUENCODE',
        'punycode': 'PUNYCODE',
        'html_entities': 'HTML ENTITIES',
        'utf8': 'UTF-8',
        'utf16': 'UTF-16',
        'morse': 'MORSE CODE',
        'ascii': 'ASCII',
        'json_escape': 'JSON ESCAPE',
        'base91': 'BASE91',
        
        // Ciphers
        'caesar': 'CAESAR CIPHER',
        'rot13': 'ROT13',
        'atbash': 'ATBASH',
        'vigenere': 'VIGENÈRE',
        'playfair': 'PLAYFAIR',
        'railfence': 'RAIL FENCE',
        'columnar': 'COLUMNAR',
        'autokey': 'AUTOKEY',
        'aes': 'AES',
        'aes_gcm': 'AES-GCM',
        'aes_ctr': 'AES-CTR',
        'chacha20': 'CHACHA20',
        'chacha20_poly1305': 'CHACHA20-POLY1305',
        'twofish': 'TWOFISH',
        'serpent': 'SERPENT',
        'blowfish': 'BLOWFISH',
        'rsa': 'RSA',
        'elgamal': 'ELGAMAL',
        'ecc': 'ECC',
        'dh_ecdh': 'DIFFIE-HELLMAN',
        
        // Hashes
        'sha256': 'SHA-256',
        'sha384': 'SHA-384',
        'sha512': 'SHA-512',
        'sha3_256': 'SHA3-256',
        'blake2b': 'BLAKE2B',
        'blake2s': 'BLAKE2S',
        'blake3': 'BLAKE3',
        'argon2id': 'ARGON2ID',
        'bcrypt': 'BCRYPT',
        'scrypt': 'SCRYPT',
        'pbkdf2': 'PBKDF2',
        'hkdf': 'HKDF',
        'hmac_sha256': 'HMAC-SHA256',
        'poly1305': 'POLY1305',
        'siphash': 'SIPHASH',
        'whirlpool': 'WHIRLPOOL',
        'ripemd160': 'RIPEMD-160',
        'skein': 'SKEIN',
        'crc32': 'CRC32',
        'hmac_blake2': 'HMAC-BLAKE2'
    };
    
    return methodNames[methodId] || methodId.toUpperCase();
}

// Process the text with the selected method
function processText() {
    if (!selectedMethod) {
        alert('Please select a method first!');
        return;
    }
    
    const inputText = document.getElementById('inputText').value;
    const resultField = document.getElementById('resultText');
    const processBtn = document.getElementById('processBtn');
    
    if (!inputText.trim()) {
        alert('Please enter some text to process!');
        return;
    }
    
    // Show loading state
    processBtn.classList.add('loading');
    processBtn.disabled = true;
    resultField.value = 'Processing...';
    
    // Simulate processing delay for better UX
    setTimeout(() => {
        try {
            let result;
            
            if (currentMode === 'encode') {
                result = encodeText(selectedMethod, inputText);
            } else {
                result = decodeText(selectedMethod, inputText);
            }
            
            resultField.value = result;
        } catch (error) {
            resultField.value = `Error: ${error.message}`;
        } finally {
            // Remove loading state
            processBtn.classList.remove('loading');
            processBtn.disabled = false;
        }
    }, 800);
}

// Encode text using the selected method
function encodeText(method, text) {
    switch(method) {
        // Encodings
        case 'base64':
            return btoa(unescape(encodeURIComponent(text)));
        case 'base32':
            return base32Encode(text);
        case 'base58':
            return base58Encode(text);
        case 'base85':
            return base85Encode(text);
        case 'base62':
            return base62Encode(text);
        case 'base36':
            return base36Encode(text);
        case 'hex':
            return Array.from(new TextEncoder().encode(text))
                .map(b => b.toString(16).padStart(2, '0'))
                .join('');
        case 'binary':
            return Array.from(new TextEncoder().encode(text))
                .map(b => b.toString(2).padStart(8, '0'))
                .join(' ');
        case 'octal':
            return Array.from(new TextEncoder().encode(text))
                .map(b => b.toString(8).padStart(3, '0'))
                .join(' ');
        case 'url':
            return encodeURIComponent(text);
        case 'quoted_printable':
            return quotedPrintableEncode(text);
        case 'uuencode':
            return uuEncode(text);
        case 'punycode':
            return punycodeEncode(text);
        case 'html_entities':
            return htmlEntitiesEncode(text);
        case 'utf8':
            return utf8Encode(text);
        case 'utf16':
            return utf16Encode(text);
        case 'morse':
            return morseEncode(text);
        case 'ascii':
            return asciiEncode(text);
        case 'json_escape':
            return JSON.stringify(text);
        case 'base91':
            return base91Encode(text);
            
        // Ciphers
        case 'caesar':
            return caesarCipher(text, 3); // Default shift of 3
        case 'rot13':
            return rot13(text);
        case 'atbash':
            return atbashCipher(text);
        case 'vigenere':
            return vigenereCipher(text, 'KEY', true);
        case 'playfair':
            return playfairCipher(text, 'KEYWORD', true);
        case 'railfence':
            return railFenceCipher(text, 3, true);
        case 'columnar':
            return columnarTransposition(text, 'KEYWORD', true);
        case 'autokey':
            return autokeyCipher(text, 'KEY', true);
            
        // Modern ciphers (simplified implementations)
        case 'aes':
        case 'aes_gcm':
        case 'aes_ctr':
        case 'chacha20':
        case 'chacha20_poly1305':
        case 'twofish':
        case 'serpent':
        case 'blowfish':
        case 'rsa':
        case 'elgamal':
        case 'ecc':
        case 'dh_ecdh':
            return `${method.toUpperCase()} encryption requires external libraries. Result: [ENCRYPTED_DATA_PLACEHOLDER]`;
            
        // Hashes (one-way only)
        case 'sha256':
            return sha256(text);
        case 'sha384':
        case 'sha512':
        case 'sha3_256':
        case 'blake2b':
        case 'blake2s':
        case 'blake3':
        case 'argon2id':
        case 'bcrypt':
        case 'scrypt':
        case 'pbkdf2':
        case 'hkdf':
        case 'hmac_sha256':
        case 'poly1305':
        case 'siphash':
        case 'whirlpool':
        case 'ripemd160':
        case 'skein':
        case 'hmac_blake2':
            return `${method.toUpperCase()} hash: [HASH_PLACEHOLDER_${text.length}_CHARS]`;
        case 'crc32':
            return crc32(text).toString(16);
            
        default:
            throw new Error(`Encoding method '${method}' not implemented`);
    }
}

// Decode text using the selected method
function decodeText(method, text) {
    switch(method) {
        // Encodings
        case 'base64':
            try {
                return decodeURIComponent(escape(atob(text)));
            } catch (e) {
                throw new Error('Invalid Base64 input');
            }
        case 'base32':
            return base32Decode(text);
        case 'base58':
            return base58Decode(text);
        case 'base85':
            return base85Decode(text);
        case 'base62':
            return base62Decode(text);
        case 'base36':
            return base36Decode(text);
        case 'hex':
            try {
                const cleanHex = text.replace(/[^0-9a-fA-F]/g, '');
                const bytes = [];
                for (let i = 0; i < cleanHex.length; i += 2) {
                    bytes.push(parseInt(cleanHex.substr(i, 2), 16));
                }
                return new TextDecoder().decode(new Uint8Array(bytes));
            } catch (e) {
                throw new Error('Invalid hex input');
            }
        case 'binary':
            try {
                const binaryGroups = text.split(/\s+/);
                const bytes = binaryGroups.map(b => parseInt(b, 2));
                return new TextDecoder().decode(new Uint8Array(bytes));
            } catch (e) {
                throw new Error('Invalid binary input');
            }
        case 'octal':
            try {
                const octalGroups = text.split(/\s+/);
                const bytes = octalGroups.map(o => parseInt(o, 8));
                return new TextDecoder().decode(new Uint8Array(bytes));
            } catch (e) {
                throw new Error('Invalid octal input');
            }
        case 'url':
            return decodeURIComponent(text);
        case 'quoted_printable':
            return quotedPrintableDecode(text);
        case 'uuencode':
            return uuDecode(text);
        case 'punycode':
            return punycodeDecode(text);
        case 'html_entities':
            return htmlEntitiesDecode(text);
        case 'utf8':
            return utf8Decode(text);
        case 'utf16':
            return utf16Decode(text);
        case 'morse':
            return morseDecode(text);
        case 'ascii':
            return asciiDecode(text);
        case 'json_escape':
            try {
                return JSON.parse(text);
            } catch (e) {
                throw new Error('Invalid JSON string');
            }
        case 'base91':
            return base91Decode(text);
            
        // Ciphers
        case 'caesar':
            return caesarCipher(text, -3); // Reverse shift of -3
        case 'rot13':
            return rot13(text); // ROT13 is its own inverse
        case 'atbash':
            return atbashCipher(text); // Atbash is its own inverse
        case 'vigenere':
            return vigenereCipher(text, 'KEY', false);
        case 'playfair':
            return playfairCipher(text, 'KEYWORD', false);
        case 'railfence':
            return railFenceCipher(text, 3, false);
        case 'columnar':
            return columnarTransposition(text, 'KEYWORD', false);
        case 'autokey':
            return autokeyCipher(text, 'KEY', false);
            
        // Modern ciphers
        case 'aes':
        case 'aes_gcm':
        case 'aes_ctr':
        case 'chacha20':
        case 'chacha20_poly1305':
        case 'twofish':
        case 'serpent':
        case 'blowfish':
        case 'rsa':
        case 'elgamal':
        case 'ecc':
        case 'dh_ecdh':
            return `${method.toUpperCase()} decryption requires external libraries. Result: [DECRYPTED_DATA_PLACEHOLDER]`;
            
        // Hashes (cannot be decoded)
        case 'sha256':
        case 'sha384':
        case 'sha512':
        case 'sha3_256':
        case 'blake2b':
        case 'blake2s':
        case 'blake3':
        case 'argon2id':
        case 'bcrypt':
        case 'scrypt':
        case 'pbkdf2':
        case 'hkdf':
        case 'hmac_sha256':
        case 'poly1305':
        case 'siphash':
        case 'whirlpool':
        case 'ripemd160':
        case 'skein':
        case 'crc32':
        case 'hmac_blake2':
            throw new Error(`${method.toUpperCase()} is a one-way hash function and cannot be decoded`);
            
        default:
            throw new Error(`Decoding method '${method}' not implemented`);
    }
}

// Prevent checkbox click event from bubbling
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('method-checkbox')) {
        e.stopPropagation();
    }
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && e.ctrlKey) {
        processText();
    }
    if (e.key === 'Escape') {
        // Clear selection
        const allCheckboxes = document.querySelectorAll('.method-checkbox');
        allCheckboxes.forEach(cb => cb.checked = false);
        selectedMethod = null;
        updateUI();
    }
});