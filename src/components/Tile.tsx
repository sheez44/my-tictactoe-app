export default function Tile(props) {
  const { handleClick, tile } = props;
  return (
    <button className="border h-20" onClick={handleClick} disabled={tile}>
      {tile}
    </button>
  );
}
