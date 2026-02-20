"use client";

import CategoriesSwipper from "../CategoriesSwipper/CategoriesSwipper";
import { useEffect, useState } from "react";

export default function CategoriesSlider() {

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function getCategories() {
      const res = await fetch("https://ecommerce.routemisr.com/api/v1/categories");
      const json = await res.json();
      setCategories(json.data);
    }

    getCategories();
  }, []);
    console.log(categories);


  return (
    <>
      <CategoriesSwipper Categories={categories} />
    </>
  );
}
