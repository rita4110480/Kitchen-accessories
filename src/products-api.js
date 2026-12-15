import axios from 'axios';
axios.defaults.baseURL = ' https://dummyjson.com';

export const fetchKitchenProducts = () => {
   return axios.get('/products/category/kitchen-accessories', {
        params: {
            limit: 6,
            sortBy: 'title',
            order: 'asc',
        }
    })
};



