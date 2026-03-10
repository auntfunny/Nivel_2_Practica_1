import Card from "./Card";
import { members } from "../javascript/members";


function MainBody() {
  return (
    <div className="relative grid grid-cols-2 grid-rows-3 md:grid-cols-3 md:grid-rows-2 justify-items-center gap-x-6 md:gap-x-10 px-6 md:px-10 h-200 md:h-190 lg:w-5xl lg:h-240">
        {members.map((member, index) => (
          <Card member={member} key={index} i={index} />
        ))}
    </div>
  );
}

export default MainBody;
