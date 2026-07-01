import { X, Plus, Minus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart } from "../../store/slices/cartSlice";
import { toggleSidebar } from "../../store/slices/popupSlice";

const CartSidebar = () => {
  const dispatch = useDispatch();
  const {isCartOpen} = useSelector((state) => state.popup);
  const { cart } = useSelector((state) => state.cart);

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) {
    dispatch(removeFromCart({ id, quantity }));
    }
    else{
      dispatch(updateCartItem({ id, quantity }));
    }
  };
  let total = 0;
  if(cart){
    total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }
  if(!isCartOpen) return null;
   

  return <>
  //overlay
  <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" 
  onClick={()=> dispatch(toggleSidebar)}/>
  //cart sidebar
  <div className="fixed right-0 top-0 h-full w-96 z-50 glass-panel animate-slide-in-right overflow-y-auto">
    <h2 className="text-xl font-semibold text-primary">Shopping Cart</h2>
    <button
            className="animate-smooth rounded-lg p-2 glass-card hover:glow-on-hover"
            onClick={() => dispatch(toggleSidebar())}
          >
            <X className="h-5 w-5 text-primary" />
          </button>
  </div>
       <div className="p-6">
        {
          cart && cart.length > 0 ? (
            <div className="text-center p-12">
              <p className="text-lg font-medium text-primary">Your cart is empty</p>
              <Link to="/products" className="mt-4 px-6 py-2 animate-smooth inline-block text-sm text-primary gradient-primary-foreground rounded-lg hover:grid-flow-row" onClick={() => dispatch(toggleSidebar())}>
                Browse Products
              </Link>
            </div>
          ) : (
            
            {/* Cart items list */ }
            <div className="space-y-4 mb-6">
              {
                cart && cart.map((item) => (
                  <div key={item.product._id} className="glass-card p-4">
                    <div className="flex items-center space-x-4">
                      <img src={item.product.image} alt={item.product.name} className="h-16 w-16 object-cover rounded" />
                      <div className="flex-1">
                        <h3 className="font-medium text-primary">{item.product.name}</h3>
                        <p className="text-lg font-bold text-primary">${item.product.price.toFixed(2)}</p>
                      </div>
                      //quantity controls
                      <div className="flex items-center space-x-3 mt-2">
                        <button
                        className ="p-1 rounded-full glass-card hover:animate-smooth"
                        onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                        >
                          <Minus className="h-4 w-4 text-primary" />
                        </button>
                        <span className="text-sm text-primary">{item.quantity}</span>
                        <button
                        className ="p-1 rounded-full glass-card hover:animate-smooth"
                        onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                        >
                          <Plus className="h-4 w-4 text-primary" />
                        </button>
                        <button className="text-sm text-primary">{item.quantity}</span>
                        <button
                        className ="p-1 rounded-full glass-card hover:animate-smooth ml-2 text-destructive"
                        onClick={() => dispatch(removeFromCart({ id: item.product._id, quantity: item.quantity }))}
                        >
                          <Trash2 className="h-4 w-4 text-destructive-foreground" /> 

                        </button>

                    </div>
                  </div>
                ))
              }
            </div>
            
            </>
          )
        }
       </div>

  </>;
};

export default CartSidebar;
