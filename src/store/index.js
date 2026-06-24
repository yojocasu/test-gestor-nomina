import { createStore } from 'vuex'
import {auth, onAuthStateChanged} from '../Utils/fireBase.js';

export default createStore({
  state: {
    user: undefined
  },
  getters: {
  },
  mutations: {
    setUser(state, payload){
      state.user = payload;
    }
  },
  actions: {
    reloadUser({commit}){
      onAuthStateChanged(auth, (user) =>{
        commit('setUser',{...user});
      });
    }
  },
  modules: {
  }
})
