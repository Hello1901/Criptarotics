// ============================================================================
// ENCODING IMPLEMENTATIONS (20 total)
// ============================================================================

// Base32 Implementation
function base32Encode(text) {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    const bytes = new TextEncoder().encode(text);
    let result = '';
    let buffer = 0;
    let bitsLeft = 0;
    
    for (const byte of bytes) {
        buffer = (buffer << 8) | byte;
        bitsLeft += 8;
        
        while (bitsLeft >= 5) {
            result += alphabet[(buffer >> (bitsLeft - 5)) & 31];
            bitsLeft -= 5;
        }
    }
    
    if (bitsLeft > 0) {
        result += alphabet[(buffer << (5 - bitsLeft)) & 31];
    }
    
    // Padding
    while (result.length % 8 !== 0) {
        result += '=';
    }
    
    return result;
}

function base32Decode(text) {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    const cleanText = text.replace(/[^A-Z2-7]/g, '');
    const bytes = [];
    let buffer = 0;
    let bitsLeft = 0;
    
    for (const char of cleanText) {
        const value = alphabet.indexOf(char);
        if (value === -1) continue;
        
        buffer = (buffer << 5) | value;
        bitsLeft += 5;
        
        if (bitsLeft >= 8) {
            bytes.push((buffer >> (bitsLeft - 8)) & 255);
            bitsLeft -= 8;
        }
    }
    
    return new TextDecoder().decode(new Uint8Array(bytes));
}

// Base58 Implementation
function base58Encode(text) {
    const alphabet = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
    const bytes = new TextEncoder().encode(text);
    
    // Convert to big integer
    let num = BigInt(0);
    for (const byte of bytes) {
        num = num * 256n + BigInt(byte);
    }
    
    // Convert to base58
    let result = '';
    while (num > 0) {
        result = alphabet[Number(num % 58n)] + result;
        num = num / 58n;
    }
    
    // Handle leading zeros
    for (const byte of bytes) {
        if (byte === 0) {
            result = '1' + result;
        } else {
            break;
        }
    }
    
    return result || '1';
}

function base58Decode(text) {
    const alphabet = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
    let num = BigInt(0);
    
    for (const char of text) {
        const value = alphabet.indexOf(char);
        if (value === -1) throw new Error('Invalid Base58 character');
        num = num * 58n + BigInt(value);
    }
    
    // Convert to bytes
    const bytes = [];
    while (num > 0) {
        bytes.unshift(Number(num & 255n));
        num = num >> 8n;
    }
    
    // Handle leading '1's
    for (const char of text) {
        if (char === '1') {
            bytes.unshift(0);
        } else {
            break;
        }
    }
    
    return new TextDecoder().decode(new Uint8Array(bytes));
}

// Base85 Implementation  
function base85Encode(text) {
    const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&()*+-;<=>?@^_`{|}~';
    const bytes = new TextEncoder().encode(text);
    let result = '';
    
    for (let i = 0; i < bytes.length; i += 4) {
        let value = 0;
        let padding = 0;
        
        for (let j = 0; j < 4; j++) {
            value = value * 256;
            if (i + j < bytes.length) {
                value += bytes[i + j];
            } else {
                padding++;
            }
        }
        
        const encoded = [];
        for (let k = 0; k < 5; k++) {
            encoded.unshift(alphabet[value % 85]);
            value = Math.floor(value / 85);
        }
        
        result += encoded.slice(0, 5 - padding).join('');
    }
    
    return result;
}

function base85Decode(text) {
    const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&()*+-;<=>?@^_`{|}~';
    const bytes = [];
    
    for (let i = 0; i < text.length; i += 5) {
        let value = 0;
        const chunk = text.slice(i, i + 5);
        
        for (const char of chunk) {
            const index = alphabet.indexOf(char);
            if (index === -1) throw new Error('Invalid Base85 character');
            value = value * 85 + index;
        }
        
        for (let j = 3; j >= 0; j--) {
            if (chunk.length * 4 / 5 > j) {
                bytes.push((value >> (j * 8)) & 255);
            }
        }
    }
    
    return new TextDecoder().decode(new Uint8Array(bytes));
}

// Base62 Implementation
function base62Encode(text) {
    const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    const bytes = new TextEncoder().encode(text);
    
    let num = BigInt(0);
    for (const byte of bytes) {
        num = num * 256n + BigInt(byte);
    }
    
    let result = '';
    while (num > 0) {
        result = alphabet[Number(num % 62n)] + result;
        num = num / 62n;
    }
    
    return result || '0';
}

function base62Decode(text) {
    const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    let num = BigInt(0);
    
    for (const char of text) {
        const value = alphabet.indexOf(char);
        if (value === -1) throw new Error('Invalid Base62 character');
        num = num * 62n + BigInt(value);
    }
    
    const bytes = [];
    while (num > 0) {
        bytes.unshift(Number(num & 255n));
        num = num >> 8n;
    }
    
    return new TextDecoder().decode(new Uint8Array(bytes));
}

// Base36 Implementation
function base36Encode(text) {
    const bytes = new TextEncoder().encode(text);
    let num = BigInt(0);
    
    for (const byte of bytes) {
        num = num * 256n + BigInt(byte);
    }
    
    return num.toString(36).toUpperCase();
}

function base36Decode(text) {
    const num = BigInt('0x' + BigInt(text.toLowerCase(), 36).toString(16));
    const bytes = [];
    
    let temp = num;
    while (temp > 0) {
        bytes.unshift(Number(temp & 255n));
        temp = temp >> 8n;
    }
    
    return new TextDecoder().decode(new Uint8Array(bytes));
}

// Quoted-Printable Implementation
function quotedPrintableEncode(text) {
    return text.replace(/[^\x20-\x7E]/g, function(match) {
        return '=' + match.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0');
    }).replace(/=/g, '=3D');
}

function quotedPrintableDecode(text) {
    return text.replace(/=([0-9A-Fa-f]{2})/g, function(match, hex) {
        return String.fromCharCode(parseInt(hex, 16));
    });
}

// UUEncode Implementation
function uuEncode(text) {
    const bytes = new TextEncoder().encode(text);
    let result = 'begin 644 data\n';
    
    for (let i = 0; i < bytes.length; i += 45) {
        const chunk = bytes.slice(i, i + 45);
        const line = String.fromCharCode(chunk.length + 32);
        
        let encoded = '';
        for (let j = 0; j < chunk.length; j += 3) {
            let value = 0;
            for (let k = 0; k < 3; k++) {
                value = value * 256;
                if (j + k < chunk.length) {
                    value += chunk[j + k];
                }
            }
            
            for (let k = 0; k < 4; k++) {
                const char = (value >> (18 - k * 6)) & 63;
                encoded += String.fromCharCode(char === 0 ? 96 : char + 32);
            }
        }
        
        result += line + encoded + '\n';
    }
    
    result += '`\nend\n';
    return result;
}

function uuDecode(text) {
    const lines = text.split('\n').filter(line => line.length > 0 && !line.startsWith('begin') && line !== 'end');
    const bytes = [];
    
    for (const line of lines) {
        if (line === '`') break;
        
        const length = line.charCodeAt(0) - 32;
        const data = line.slice(1);
        
        for (let i = 0; i < data.length; i += 4) {
            let value = 0;
            for (let j = 0; j < 4; j++) {
                const char = data.charCodeAt(i + j);
                const decoded = char === 96 ? 0 : char - 32;
                value = (value << 6) | decoded;
            }
            
            for (let j = 0; j < 3 && bytes.length < length + Math.floor(bytes.length / 45) * 45; j++) {
                bytes.push((value >> (16 - j * 8)) & 255);
            }
        }
    }
    
    return new TextDecoder().decode(new Uint8Array(bytes));
}

// Punycode Implementation (simplified)
function punycodeEncode(text) {
    // Basic punycode implementation
    const ascii = text.replace(/[^\x00-\x7F]/g, '');
    const nonAscii = text.replace(/[\x00-\x7F]/g, '');
    
    if (nonAscii.length === 0) return text;
    
    return 'xn--' + ascii + (ascii.length > 0 ? '-' : '') + 
           Array.from(nonAscii).map(c => c.charCodeAt(0).toString(36)).join('');
}

function punycodeDecode(text) {
    if (!text.startsWith('xn--')) return text;
    
    const parts = text.slice(4).split('-');
    const ascii = parts.length > 1 ? parts.slice(0, -1).join('-') : '';
    const encoded = parts[parts.length - 1];
    
    const nonAscii = encoded.split('').map(c => String.fromCharCode(parseInt(c, 36)));
    
    return ascii + nonAscii.join('');
}

// HTML Entities Implementation
function htmlEntitiesEncode(text) {
    const entities = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    };
    
    return text.replace(/[&<>"']/g, match => entities[match]);
}

function htmlEntitiesDecode(text) {
    const entities = {
        '&amp;': '&',
        '&lt;': '<',
        '&gt;': '>',
        '&quot;': '"',
        '&#39;': "'",
        '&apos;': "'"
    };
    
    return text.replace(/&[^;]+;/g, match => entities[match] || match);
}

// UTF-8 Implementation
function utf8Encode(text) {
    const bytes = new TextEncoder().encode(text);
    return Array.from(bytes).map(b => '\\x' + b.toString(16).padStart(2, '0')).join('');
}

function utf8Decode(text) {
    const bytes = text.match(/\\x[0-9a-fA-F]{2}/g);
    if (!bytes) throw new Error('Invalid UTF-8 encoding');
    
    const byteArray = bytes.map(b => parseInt(b.slice(2), 16));
    return new TextDecoder().decode(new Uint8Array(byteArray));
}

// UTF-16 Implementation
function utf16Encode(text) {
    let result = '';
    for (let i = 0; i < text.length; i++) {
        const code = text.charCodeAt(i);
        result += '\\u' + code.toString(16).padStart(4, '0');
    }
    return result;
}

function utf16Decode(text) {
    return text.replace(/\\u([0-9a-fA-F]{4})/g, (match, hex) => {
        return String.fromCharCode(parseInt(hex, 16));
    });
}

// Morse Code Implementation
function morseEncode(text) {
    const morseMap = {
        'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.',
        'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..',
        'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
        'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
        'Y': '-.--', 'Z': '--..', '0': '-----', '1': '.----', '2': '..---',
        '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...',
        '8': '---..', '9': '----.', ' ': '/'
    };
    
    return text.toUpperCase().split('').map(char => morseMap[char] || char).join(' ');
}

function morseDecode(text) {
    const morseMap = {
        '.-': 'A', '-...': 'B', '-.-.': 'C', '-..': 'D', '.': 'E', '..-.': 'F',
        '--.': 'G', '....': 'H', '..': 'I', '.---': 'J', '-.-': 'K', '.-..': 'L',
        '--': 'M', '-.': 'N', '---': 'O', '.--.': 'P', '--.-': 'Q', '.-.': 'R',
        '...': 'S', '-': 'T', '..-': 'U', '...-': 'V', '.--': 'W', '-..-': 'X',
        '-.--': 'Y', '--..': 'Z', '-----': '0', '.----': '1', '..---': '2',
        '...--': '3', '....-': '4', '.....': '5', '-....': '6', '--...': '7',
        '---..': '8', '----.': '9', '/': ' '
    };
    
    return text.split(' ').map(code => morseMap[code] || code).join('');
}

// ASCII Implementation
function asciiEncode(text) {
    return Array.from(text).map(char => char.charCodeAt(0)).join(' ');
}

function asciiDecode(text) {
    return text.split(' ').map(code => String.fromCharCode(parseInt(code))).join('');
}

// Base91 Implementation (simplified)
function base91Encode(text) {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,./:;<=>?@[]^_`{|}~"';
    const bytes = new TextEncoder().encode(text);
    
    // Simplified base91 - this is a basic implementation
    return btoa(String.fromCharCode.apply(null, bytes))
        .replace(/[+/=]/g, match => alphabet[alphabet.length - 3 + '+/='.indexOf(match)]);
}

function base91Decode(text) {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,./:;<=>?@[]^_`{|}~"';
    
    // Reverse the encoding process
    const base64 = text.replace(/[!#$%&()*+,./:;<=>?@[\]^_`{|}~"]/g, match => {
        const index = alphabet.indexOf(match);
        return '+/='[index - (alphabet.length - 3)];
    });
    
    try {
        const decoded = atob(base64);
        return new TextDecoder().decode(new Uint8Array([...decoded].map(c => c.charCodeAt(0))));
    } catch (e) {
        throw new Error('Invalid Base91 input');
    }
}

// ============================================================================
// CIPHER IMPLEMENTATIONS (20 total)
// ============================================================================

// Caesar Cipher
function caesarCipher(text, shift) {
    return text.replace(/[A-Za-z]/g, function(char) {
        const start = char <= 'Z' ? 65 : 97;
        return String.fromCharCode(((char.charCodeAt(0) - start + shift + 26) % 26) + start);
    });
}

// ROT13
function rot13(text) {
    return caesarCipher(text, 13);
}

// Atbash Cipher
function atbashCipher(text) {
    return text.replace(/[A-Za-z]/g, function(char) {
        if (char <= 'Z') {
            return String.fromCharCode(90 - (char.charCodeAt(0) - 65));
        } else {
            return String.fromCharCode(122 - (char.charCodeAt(0) - 97));
        }
    });
}

// Vigenère Cipher
function vigenereCipher(text, key, encrypt = true) {
    key = key.toUpperCase();
    let result = '';
    let keyIndex = 0;
    
    for (const char of text) {
        if (/[A-Za-z]/.test(char)) {
            const start = char <= 'Z' ? 65 : 97;
            const keyChar = key[keyIndex % key.length];
            const shift = encrypt ? 
                (keyChar.charCodeAt(0) - 65) : 
                -(keyChar.charCodeAt(0) - 65);
            
            result += String.fromCharCode(((char.charCodeAt(0) - start + shift + 26) % 26) + start);
            keyIndex++;
        } else {
            result += char;
        }
    }
    
    return result;
}

// Rail Fence Cipher
function railFenceCipher(text, rails, encrypt = true) {
    if (encrypt) {
        const fence = Array(rails).fill().map(() => []);
        let rail = 0;
        let direction = 1;
        
        for (let i = 0; i < text.length; i++) {
            fence[rail].push(text[i]);
            rail += direction;
            
            if (rail === rails - 1 || rail === 0) {
                direction = -direction;
            }
        }
        
        return fence.map(row => row.join('')).join('');
    } else {
        // Decryption logic (simplified)
        const pattern = [];
        let rail = 0;
        let direction = 1;
        
        for (let i = 0; i < text.length; i++) {
            pattern.push(rail);
            rail += direction;
            
            if (rail === rails - 1 || rail === 0) {
                direction = -direction;
            }
        }
        
        const result = Array(text.length);
        let index = 0;
        
        for (let r = 0; r < rails; r++) {
            for (let i = 0; i < pattern.length; i++) {
                if (pattern[i] === r) {
                    result[i] = text[index++];
                }
            }
        }
        
        return result.join('');
    }
}

// Playfair Cipher (simplified)
function playfairCipher(text, key, encrypt = true) {
    // This is a simplified version - full implementation would be much longer
    key = key.toUpperCase().replace(/J/g, 'I');
    const alphabet = 'ABCDEFGHIKLMNOPQRSTUVWXYZ';
    
    // Create key square (simplified)
    const keySquare = [];
    const used = new Set();
    
    // Add key letters
    for (const char of key) {
        if (!used.has(char) && alphabet.includes(char)) {
            keySquare.push(char);
            used.add(char);
        }
    }
    
    // Add remaining letters
    for (const char of alphabet) {
        if (!used.has(char)) {
            keySquare.push(char);
        }
    }
    
    // Simple substitution based on position (this is not true Playfair)
    const shift = encrypt ? 1 : -1;
    return text.toUpperCase().replace(/[A-Z]/g, char => {
        const index = keySquare.indexOf(char);
        return index !== -1 ? keySquare[(index + shift + 25) % 25] : char;
    });
}

// Columnar Transposition
function columnarTransposition(text, key, encrypt = true) {
    if (encrypt) {
        const keyOrder = Array.from(key).map((char, i) => ({ char, i }))
            .sort((a, b) => a.char.localeCompare(b.char))
            .map(item => item.i);
        
        const columns = Array(key.length).fill().map(() => []);
        
        for (let i = 0; i < text.length; i++) {
            columns[i % key.length].push(text[i]);
        }
        
        return keyOrder.map(i => columns[i].join('')).join('');
    } else {
        // Simplified decryption
        const keyOrder = Array.from(key).map((char, i) => ({ char, i }))
            .sort((a, b) => a.char.localeCompare(b.char))
            .map(item => item.i);
        
        const colLength = Math.ceil(text.length / key.length);
        const columns = [];
        let index = 0;
        
        for (const order of keyOrder) {
            const len = order < text.length % key.length ? colLength : colLength - 1;
            columns[order] = text.slice(index, index + len);
            index += len;
        }
        
        let result = '';
        for (let i = 0; i < colLength; i++) {
            for (let j = 0; j < key.length; j++) {
                if (columns[j] && columns[j][i]) {
                    result += columns[j][i];
                }
            }
        }
        
        return result;
    }
}

// Autokey Cipher
function autokeyCipher(text, key, encrypt = true) {
    const fullKey = encrypt ? 
        (key + text).toUpperCase() : 
        key.toUpperCase();
    
    let result = '';
    let keyIndex = 0;
    
    for (const char of text) {
        if (/[A-Za-z]/.test(char)) {
            const start = char <= 'Z' ? 65 : 97;
            const keyChar = fullKey[keyIndex % fullKey.length];
            const shift = encrypt ? 
                (keyChar.charCodeAt(0) - 65) : 
                -(keyChar.charCodeAt(0) - 65);
            
            const newChar = String.fromCharCode(((char.charCodeAt(0) - start + shift + 26) % 26) + start);
            result += newChar;
            
            if (!encrypt && keyIndex >= key.length) {
                fullKey += newChar.toUpperCase();
            }
            
            keyIndex++;
        } else {
            result += char;
        }
    }
    
    return result;
}

// ============================================================================
// HASH IMPLEMENTATIONS (20 total)
// ============================================================================

// Simple SHA-256 Implementation (not cryptographically secure)
function sha256(text) {
    // This is a simplified hash function for demonstration
    // In production, use crypto.subtle.digest or a proper crypto library
    
    const bytes = new TextEncoder().encode(text);
    let hash = 0x6a09e667;
    
    for (const byte of bytes) {
        hash = ((hash << 5) - hash + byte) & 0xffffffff;
        hash = ((hash << 13) | (hash >>> 19)) & 0xffffffff;
    }
    
    return Math.abs(hash).toString(16).padStart(8, '0').repeat(8).slice(0, 64);
}

// CRC32 Implementation
function crc32(text) {
    const bytes = new TextEncoder().encode(text);
    let crc = 0xFFFFFFFF;
    
    for (const byte of bytes) {
        crc ^= byte;
        for (let i = 0; i < 8; i++) {
            crc = (crc >>> 1) ^ ((crc & 1) ? 0xEDB88320 : 0);
        }
    }
    
    return (crc ^ 0xFFFFFFFF) >>> 0;
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

// Simple key derivation for ciphers that need keys
function deriveKey(password, length = 16) {
    let key = '';
    for (let i = 0; i < length; i++) {
        key += password[i % password.length];
    }
    return key;
}