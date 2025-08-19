import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from './firebase-config';


const hashPassword = async (password) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
};


export const registerUser = async (username, password, name = '', lastname = '') => {
  try {
    const userDoc = await getDoc(doc(db, 'users', username));
    
    if (userDoc.exists()) {
      throw new Error('El usuario ya existe');
    }

    const hashedPassword = await hashPassword(password);

    await setDoc(doc(db, 'users', username), {
      usuario: username,
      password: hashedPassword,
      name: name,
      lastname: lastname
    });

    return { success: true, username };

  } catch (error) {
    console.error('Error en registro:', error);
    throw error;
  }
};


export const loginUser = async (username, password) => {
  try {
    const userDoc = await getDoc(doc(db, 'users', username));
    
    if (!userDoc.exists()) {
      throw new Error('Usuario no encontrado');
    }

    const userData = userDoc.data();
    const hashedPassword = await hashPassword(password);
    
    if (userData.password !== hashedPassword) {
      throw new Error('Contraseña incorrecta');
    }

    await setDoc(doc(db, 'users', username), {
      ...userData,
      lastLogin: new Date()
    });

    localStorage.setItem('currentUser', JSON.stringify({
      usuario: userData.usuario,
      name: userData.name,
      lastname: userData.lastname,
      loginTime: new Date().toISOString()
    }));

    return { 
      success: true, 
      user: {
        usuario: userData.usuario,
        name: userData.name,
        lastname: userData.lastname
      }
    };

  } catch (error) {
    console.error('Error en login:', error);
    throw error;
  }
};


export const getCurrentUser = () => {
  try {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error('Error obteniendo usuario actual:', error);
    return null;
  }
};

export const logoutUser = () => {
  localStorage.removeItem('currentUser');
};
