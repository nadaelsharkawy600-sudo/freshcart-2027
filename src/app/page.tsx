import MainSlider from "./_components/MainSlider/MainSlider";
import CategoriesSlider from "./_components/CategoriesSlider/CategoriesSlider";
import AllProducts from "./_components/AllProducts/AllProducts";


export default function Home() {
  return (
    <>
       {/* <h1>hello from home component</h1>  */}
      <MainSlider />
      < CategoriesSlider/>
      < AllProducts/>
    </>
  );
}
