import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";

const ProductItem = ({ id, name, image, price }) => {
    const { currency } = useContext(ShopContext);

    return (
        <Link
            to={`/product/${id}`}
            className="flex h-full flex-col text-gray-700 cursor-pointer"
        >
            <div className="aspect-3/4 overflow-hidden">
                <img
                    src={image[0]}
                    className="h-full w-full object-cover hover:scale-110 transition ease-in-out"
                />
            </div>
            <p className="line-clamp-2 min-h-10 pt-3 pb-1 text-sm">{name}</p>
            <p className="text-sm font-medium">
                {currency} {price}
            </p>
        </Link>
    );
};
export default ProductItem;
