import FlavorItem from "../components/FlavorItem";
import { shopFlavorlists } from "../constants";
const ShopFlavorSection = () => {
  return (
    <section className="shop-flavor-container">
      <div className="flavor-contain">
        {shopFlavorlists.map((flavor, index) => (
            <FlavorItem
              key={index}
              bg={`/images/${flavor.color}-bg.webp`}
              title={`${flavor.name}`}
              product={`/images/${flavor.color}-product.webp`}
              elements={`/images/${flavor.color}-elements.webp`}
              className="grid-rows-1"
            />
        ))}
      </div>
    </section>
  );
};

export default ShopFlavorSection;
