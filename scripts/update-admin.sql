UPDATE admin_users
SET password_hash = 'pbkdf2$sha256$100000$MM20zDkuQLA7vM_QQDyf0w$IFgRhgyMSX9Pe_VpTvvEoNYIGjqZ7trxB2JJ4U02SLY'
WHERE email = 'coeur-accord2018@orange.fr';
