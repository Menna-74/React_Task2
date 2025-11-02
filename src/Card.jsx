import { Images } from "lucide-react";
import "./App.css";
export default function Card({productName, ratingStars, ratingCount, productImg, price}){
    return(
        <div className="flex flex-col gap-3.5 justify-between items-center w-[95%] sm:w-[45%] md:w-[23%] lg:w-[18%] h-[550px] m-2 p-3 bg-white rounded-[9px] shadow-[0px_0px_5px_#0986e9]">
            <header className="flex flex-col items-center gap-1.5">
                <h3 className="text-center">{productName}</h3>
                <div className="flex gap-4 justify-center items-center">
                    <img src={(ratingStars === 5) ? "images/ratings/rating-50.png" : "images/ratings/rating-45.png"} alt="stars" className="w-[40%]" />
                    <p>{ratingCount}</p>
                </div>
            </header>

            <img src={productImg} alt="product image" className="w-[140px] object-contain"/>

            <footer className="flex flex-col justify-between w-full gap-2.5">
                <div className="flex justify-between">
                    <div>${price/100}</div>
                    <select className="focus: outline-[#0986e9] w-10 ">
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </select>
                </div>
                <button className="bg-[#0986e9] text-white text-[16px] font-bold rounded-[10px] p-1.5 cursor-pointer">Add to cart</button>
            </footer>
        </div>
    )
}