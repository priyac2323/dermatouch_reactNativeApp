import {create} from 'apisauce';
import {store} from '../redux/store';

export const ENDPOINTS = {
  LOGIN: '/auth/login',
  GET_PRODUCTS: '/products',
  PLACE_ORDER: '/orders',
  GET_ORDER: '/orders',
};

const api = create({
  baseURL: 'https://dermatouch-backend-oq2q.onrender.com/api',
  timeout: 10000,
});

export const apiRequest = async ({
  endpoint,
  method = 'get',
  data = null,
  headers = {'Content-Type': 'application/json'},
}) => {
  try {
    const token = store.getState().auth.authToken;

    const finalHeaders = {
      ...headers,
      ...(token ? {Authorization: `Bearer ${token}`} : {}),
    };

    let response;

    if (method.toLowerCase() === 'get') {
      response = await api.get(endpoint, data, {headers: finalHeaders});
    } else {
      // post
      response = await api[method.toLowerCase()](endpoint, data, {
        headers: finalHeaders,
      });
    }

    if (!response.ok) {
      console.error(`❌ HTTP Error [${response.status}]:`, response.problem);
      return {
        message: response.data?.message || null,
        success: false,
        error: response.problem || 'HTTP error',
        status: response.status,
      };
    }

    if (response.data?.status === false) {
      console.warn(`⚠️ API Logic Error:`, response.data?.message);
      return {
        message: response.data?.message || null,
        success: false,
        error: response.data?.message || 'API returned status: false',
        status: response.status,
      };
    }

    return {
      message: response.data?.message || null,
      success: true,
      data: response.data?.data ?? response.data,
      status: response.status,
    };
  } catch (error) {
    console.error('❌ Network Error:', error.message);
    return {
      success: false,
      error: 'Network error. Please try again.',
    };
  }
};

export const ApiService = {
  login: credentials =>
    apiRequest({
      endpoint: ENDPOINTS.LOGIN,
      method: 'post',
      data: credentials,
    }),

  getProducts: (params = {}) =>
    apiRequest({
      endpoint: ENDPOINTS.GET_PRODUCTS,
      method: 'get',
      data: params,
    }),

  placeOrder: orderData =>
    apiRequest({
      endpoint: ENDPOINTS.PLACE_ORDER,
      method: 'post',
      data: orderData,
    }),
  getOrder: () =>
    apiRequest({
      endpoint: ENDPOINTS.GET_ORDER,
      method: 'get',
    }),
};
