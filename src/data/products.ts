export type Product = {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  brand: "Tupperware" | "ALMA";
};

export const products: Product[] = [
  {
    id: "alma-pot-set-01",
    name: "Set de ollas ALMA",
    description: "Distribución pareja del calor y antiadherente para el uso diario.",
    price: "$180.000",
    image: "/products/pot-set.svg",
    brand: "ALMA",
  },
  {
    id: "alma-frypan-02",
    name: "Sartén cerámica ALMA",
    description: "Sartén liviana con superficie cerámica resistente a rayaduras.",
    price: "$58.000",
    image: "/products/ceramic-pan.svg",
    brand: "ALMA",
  },
  {
    id: "alma-baking-06",
    name: "Bandeja para horno ALMA",
    description: "Bandeja antiadherente para galletas, verduras y más.",
    price: "$18.000",
    image: "/products/baking-tray.svg",
    brand: "ALMA",
  },
  {
    id: "alma-kettle-08",
    name: "Pava ALMA para hornalla",
    description: "Pava silbadora con mango ergonómico.",
    price: "$48.000",
    image: "/products/kettle.svg",
    brand: "ALMA",
  },
  {
    id: "tupper-container-03",
    name: "Set de recipientes Tupperware",
    description: "Recipientes apilables para mantener ingredientes frescos.",
    price: "$42.000",
    image: "/products/containers.svg",
    brand: "Tupperware",
  },
  {
    id: "tupper-storage-07",
    name: "Frascos Tupperware",
    description: "Frascos transparentes con tapa hermética para alacena.",
    price: "$28.000",
    image: "/products/glass-jars.svg",
    brand: "Tupperware",
  },
  {
    id: "tupper-utensils-04",
    name: "Utensilios Tupperware",
    description: "Espátulas y cucharas de silicona con agarre cómodo.",
    price: "$22.000",
    image: "/products/utensils.svg",
    brand: "Tupperware",
  },
  {
    id: "tupper-knife-05",
    name: "Cuchillo Tupperware",
    description: "Cuchillo de acero inoxidable para cortes precisos.",
    price: "$35.000",
    image: "/products/chef-knife.svg",
    brand: "Tupperware",
  },
];


