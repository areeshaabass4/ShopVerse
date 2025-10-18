export default function CartItem({ title, price }: { title: string; price: number }) {
  return (
    <div className="flex justify-between p-3 border-b">
      <p>{title}</p>
      <p className="font-semibold">${price}</p>
    </div>
  );
}
