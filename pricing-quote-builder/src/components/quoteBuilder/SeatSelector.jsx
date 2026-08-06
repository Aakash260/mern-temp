export default function SeatSelector({
  seats,
  setSeats,
}) {
  return (
    <div className="mt-8">
      <label className="block mb-2 font-semibold">
        Number of Seats
      </label>

      <input
        type="number"
        min={1}
        value={seats}
        onChange={(e) => setSeats(Number(e.target.value))}
        className="border rounded p-2 w-40"
      />
    </div>
  );
}