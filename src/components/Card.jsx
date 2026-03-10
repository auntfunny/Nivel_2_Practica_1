import { useState, useEffect } from "react";

const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [matches, query]);

  return matches;
};

function Card({ member, i }) {
  const isBigScreen = useMediaQuery("(min-width: 768px)");
  let classes = "relative flex w-40 md:w-55 lg:w-70";
  if (isBigScreen) {
    if (i % 3 === 1) {
      classes += " self-end";
    }
  } else {
    if (i % 2 === 1) {
      classes += " self-end";
    }
  }

  return (
    <div className={classes}>
      <div className="pr-4 lg:pr-5">
        <img src={member.photo} alt="Team Member Image" className="w-full" />
        <p className="font-bold md:text-lg lg:text-xl">{member.memberName}</p>
      </div>
      <p className="origin-top-left rotate-90 inline-block uppercase text-[10px] md:text-xs lg:text-sm font-light h-5 w-0 whitespace-nowrap">
        {member.role}
      </p>
    </div>
  );
}

export default Card;
