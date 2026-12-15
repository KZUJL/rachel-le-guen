
import assert from 'node:assert/strict';
import { hashPassword, verifyPassword } from './password.ts';

const password = 'Rachel-Test-2026!';

console.log('Test 1 : génération du hash');

const hash = await hashPassword(password);

assert.ok(hash.startsWith('pbkdf2$sha256$'));
assert.notEqual(hash, password);

console.log('✅ Hash généré');

console.log('Test 2 : vérification du bon mot de passe');

const validPassword = await verifyPassword(password, hash);

assert.equal(validPassword, true);

console.log('✅ Bon mot de passe accepté');

console.log('Test 3 : vérification du mauvais mot de passe');

const invalidPassword = await verifyPassword('MauvaisMotDePasse!', hash);

assert.equal(invalidPassword, false);

console.log('✅ Mauvais mot de passe refusé');

console.log('Test 4 : refus d’un mot de passe trop court');

await assert.rejects(
    () => hashPassword('tropcourt'),
    /au moins 12 caractères/
);

console.log('✅ Mot de passe trop court refusé');

console.log('\n🎉 Tous les tests sont réussis !');
