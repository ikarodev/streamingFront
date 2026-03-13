interface ICard {
  image: string;
  title?: string;
}

const Card = ({image, title}: ICard) => {
  return (
    <div>
      <img
        src={image}
        alt={title}
        className="rounded-lg cursor-pointer shadow-md object-cover w-full h-full"
      />
    </div>
  );
};

export default Card