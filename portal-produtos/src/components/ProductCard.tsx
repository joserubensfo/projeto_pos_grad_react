import type { Product } from "../models/Product";

interface ProductCardProps {
    product: Product;
    key: number;
    onEdit: (product: Product) => void;
    onDelete: (product: Product) => void;
}

export default function ProductCard({ product, onEdit, onDelete }: ProductCardProps) {
    return (
        <li className="bg-slate-100 p-4 rounded shadow-sm flex justify-between items-center">
            <div>
                <p className="font-medium">{product.name}</p>
                <p className="text-sm text-gray-600">R$ {product.price.toFixed(2)}</p>
            </div>

            <div className="flex gap-4">
                <button
                    className="text-sm px-3 py-1 rounded bg-blue-100 text-blue-700 hover:bg-blue-200 transition"
                    onClick={() => onEdit(product)}
                >
                    Editar
                </button>
                <button
                    className="text-sm px-3 py-1 rounded bg-red-100 text-red-700 hover:bg-red-200 transition"
                    onClick={() => onDelete(product)}
                >
                    Excluir
                </button>
            </div>
        </li>
    );
}