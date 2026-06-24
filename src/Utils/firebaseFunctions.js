import firebase from 'firebase/app';
import {auth, reauthenticateWithCredential, EmailAuthProvider } from './fireBase.js';

export function reauthenticate(pass){
    const user = auth.currentUser;
    const credentials = EmailAuthProvider.credential(user.email, pass);
    return reauthenticateWithCredential(user, credentials);
}
