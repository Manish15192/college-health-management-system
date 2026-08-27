<?php

function encrypt($plaintext) {
    $key = "my_super_secret_key";
    $cipher = "AES-256-CBC";

    // Create a 256-bit key from the given secret
    $key = hash('sha256', $key, true);

    // Generate a random initialization vector
    $iv = openssl_random_pseudo_bytes(openssl_cipher_iv_length($cipher));

    // Encrypt the data
    $ciphertext = openssl_encrypt($plaintext, $cipher, $key, OPENSSL_RAW_DATA, $iv);

    // Encode with base64 for safe storage and return IV + ciphertext
    return base64_encode($iv . $ciphertext);
}

function decrypt($encrypted) {
    $key = "my_super_secret_key";
    $cipher = "AES-256-CBC";

    // Base64 decode
    $data = base64_decode($encrypted);

    // Create a 256-bit key from the given secret
    $key = hash('sha256', $key, true);

    // Get the IV length
    $ivLength = openssl_cipher_iv_length($cipher);

    // Extract the IV and the ciphertext
    $iv = substr($data, 0, $ivLength);
    $ciphertext = substr($data, $ivLength);

    // Decrypt and return the original plaintext
    return openssl_decrypt($ciphertext, $cipher, $key, OPENSSL_RAW_DATA, $iv);
}
?>
