import { createContext, useEffect, useState } from "react";
import { apiUrl, userToken } from "../common/http";

export const CartContext = createContext();

export const CartProvider = ({children}) => {
      const [cartData, setCartData] = useState(JSON.parse(localStorage.getItem('cart')) || []);

      const [shippingCost, setShippingCost] = useState(0);

      const addToCart = (product, size=null) => {
        let updatedCart = [...cartData];

        // If Cart is empty
        if(cartData.length == 0) {
            updatedCart.push({
                id : `${product.id}-${Math.floor(Math.random() * 10000000)}`,
                product_id : product.id,
                size : size,
                title : product.title,
                price : product.price,
                qty : 1,
                image_url : product.image_url
            });
        }else{
            // If size is not empty
            if(size != null) {
                const isProductExists = updatedCart.find(item =>
                    item.product_id == product.id && item.size == size
                )
            //  If product and size combination exist then increase qty
            if(isProductExists) {
                updatedCart = updatedCart.map(item => (item.product_id == product.id && item.size == size) ? {...item, qty: item.qty+1} : item)
            }else{
            // If product and size combination not exist then add new item
                updatedCart.push({
                id : `${product.id}-${Math.floor(Math.random() * 10000000)}`,
                product_id : product.id,
                size : size,
                title : product.title,
                price : product.price,
                qty : 1,
                image_url : product.image_url
            });
            }

            }else{
                // When size is null
                const isProductExists = updatedCart.find(item =>
                    item.product_id == product.id 
                )
                // when product found in cart then increase qty
                 if(isProductExists) {
                    updatedCart = updatedCart.map(item => (item.product_id == product.id ) ? {...item, qty: item.qty+1} : item)
                }else{
                // If product not exist then add new item
                    updatedCart.push({
                    id : `${product.id}-${Math.floor(Math.random() * 10000000)}`,
                    product_id : product.id,
                    size : size,
                    title : product.title,
                    price : product.price,
                    qty : 1,
                    image_url : product.image_url
                });
                }

            }
            
        }

        setCartData(updatedCart);
        localStorage.setItem('cart',JSON.stringify(updatedCart));


      }

      const shipping = () => {

            let shippingAmount = 0;
                cartData.map(item => {
                    shippingAmount += item.qty * shippingCost;
                })

            return shippingAmount;
        }

        const subTotal  = () => {
            let subtotal = 0;
            cartData.map(item => {
                subtotal += item.qty * item.price;
            })

            return subtotal;
        }

        const grandTotal = () => {
            return subTotal() + shipping();
        }

        const updateCartItem = (itemId, newQty) => {
            let updatedCart = [...cartData];
            updatedCart = updatedCart.map(item => 
                 (item.id == itemId) ? {...item, qty: newQty} : item
            )
            setCartData(updatedCart);
            localStorage.setItem('cart',JSON.stringify(updatedCart));
            
        }

        const deleteCartItem = (itemId) => {
           const newCartData = cartData.filter(item => item.id != itemId);
           setCartData(newCartData);
           localStorage.setItem('cart',JSON.stringify(newCartData));
        }

        const getQty = () => {
            let qty = 0;
            cartData.map(item => {
                qty += parseInt(item.qty);
            });
            return qty;
        }

        useEffect(() => {
          fetch(`${apiUrl}/get-shipping-front`,{
                method:'get',
                headers:{
                    'Content-Type' : 'application/json',
                    'Accept' : 'application/json',
                    'Authorization' : `Bearer ${userToken()}`
                }
            }).then(response => response.json())
            .then(data => {
                if(data.status == true) {
                   setShippingCost(data.data.shipping_charge);
                }
            })
        },[]);


      return (
        <CartContext.Provider value={{ addToCart,cartData,grandTotal,subTotal,shipping,updateCartItem,deleteCartItem,getQty }}>
             {children}
        </CartContext.Provider>
      )

}