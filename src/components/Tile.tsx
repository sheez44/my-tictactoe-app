export default function Tile(props) {
  const { handleClick } = props;
  return <div className="border h-20" onClick={handleClick}></div>;
}
