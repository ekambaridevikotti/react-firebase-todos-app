import axios from "axios"
import { auth } from "../firebase/firebase.config"
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth"

export const signupService = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password)
}

export const loginService = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password)
}

export const logoutService = () => {
  return signOut(auth)
}
