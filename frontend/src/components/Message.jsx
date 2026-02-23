export const Message = ({ message }) => {
  return (
    <div className="text-green-500 text-xl">
      {message || "No message received yet"} {/* fallback */}
    </div>
  );
};