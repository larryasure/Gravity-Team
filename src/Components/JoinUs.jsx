import React from "react";

export default function JoinUs() {
  return (
    <>
      <div className="flex w-full items-center gap-25 px-9 py-16 ">
        <div className="lola w-1/2 flex flex-col gap-2">
          <p className="lola2 text-3xl ">Join</p>
          <p className="text-3xl">Gravity Team</p>
        </div>

        <div className="w-1/2 flex max-w-2xl flex-col space-y-4 px-4">
          <p>
            Join our community of innovators, problem solvers and owners who
            apply scientific discovery techniques to make crypto markets a
            better place for everyone.
          </p>
          <p>
            As we emphasize it in our name – Gravity Team, we are a team. A team
            of bright, talented people, each masters of their specialty, curious
            about the world and eager to solve the new exciting cryptocurrency
            market problems, build cool stuff and have fun whilst doing so!
          </p>
          <button className="flex items-center gap-3 cursor-pointer">
            <span className="relative inline-block pb-0.5">
              Learn more about working with us
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-[#6569d1] via-[#6ca5d8] to-[#aca991]  "></span>
            </span>
            <span className="active:scale-125 duration-500">
              <img src="/src/assets/arrow.svg.png" alt="" />
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
