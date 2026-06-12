import React, { use, useState, useEffect } from 'react'
import { useContext } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext.jsx';
import { assets } from '../assets/frontend_assets/assets.js';

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');
  
  const fetchProductData = async () => {
    products.map((item) => {
      if (item._id === productId) {
        setProductData(item);
        setImage(item.image[0]);
        return null;
      }
    });
  };

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  return productData ? (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
        <div className='flex-1 flex felx-col-reverse gap-3 sm:felx-row'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {productData.image.map((item, index) => (
              <img
                key={index}
                onClick={()=>setImage(item)}
                src={item}
                alt={`Product ${index + 1}`}
                className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer'
              />
            ))}
          </div>
          <div className='w-full sm:s-[80%]'>
            <img src={image} alt='product' className='w-full h-auto' />
          </div>
        </div>

        <div className='flex-1'>
          <h1 className='font-medium text-2xl mt-2' >{productData.name}</h1>
          <div className='felx items-center gap-1 mt-2'>
            <img src={assets.star_icon} alt="" className="w-3.5" />
            <img src={assets.star_icon} alt="" className="w-3.5" />
            <img src={assets.star_icon} alt="" className="w-3.5" />
            <img src={assets.star_icon} alt="" className="w-3.5" />
            <img src={assets.star_dull_icon} alt="" className="w-3.5" />
            <p className='pl-2'>(4.5)</p>
          </div>
          <p className='mt-5 text-3xl font-medium'>
            {currency} {productData.price}
          </p>
          <p className='mt-5 text-gray-500 w-4/5'>{productData.description}</p>
          <div className='flex flex-col gap-4 my-8'>
            <p>Select Size</p>
            <div className='flex gap-2'>
              {productData.sizes.map((item, index) => (
                <button onClick={()=>setSize(item)} className={`border py-2 px-4 bg-gray-100 ${item === size ? 'border-orange-500' : ''}`} key={index}>{item}</button>

              ))}
            </div>

          </div>
          <button onClick={()=> addToCart(productData._id,size)} className='bg-black text-white py-3 px-8 text-sm active:bg-gray-700'>Add to Cart</button>
          <hr className='mt-8 sm:w-4'></hr>
          <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
            <p>100% Original Products</p>
            <p>Free Delivery on orders over $50</p>
            <p>30-day return policy</p>
          </div>
        </div>
      </div>

      <div className='mt-20'>
        <div className='flex'>
          <b className='border px-5 py-3 text-sm'>Discription</b>
          <p className='border px-5 py-3 text-sm'>Reviews</p>
        </div>
        <div className='flex felx-col gap-4 border px-6 py-6 text:sm text-gray-500'>
          <p>dummy text</p>

        </div>

      </div>
    </div>

  ) : <div className='opacity-0'>Product not found</div>
}

export default Product
