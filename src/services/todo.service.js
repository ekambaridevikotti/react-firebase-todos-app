import { db } from "../firebase/firebase.config"
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where
} from "firebase/firestore"

export const addTodo = (userId, title) =>
  addDoc(collection(db, "todos"), {
    userId,
    title,
    completed: false,
  })

export const getTodos = (userId) => {
  const q = query(collection(db, "todos"), where("userId", "==", userId))
  return getDocs(q)
}

export const updateTodo = (id, data) =>
  updateDoc(doc(db, "todos", id), data)

export const deleteTodo = (id) =>
  deleteDoc(doc(db, "todos", id))
