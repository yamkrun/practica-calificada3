import React from "react";

export default function Form() {
  return (
    <form className=" flex flex-col space-y-4 p-4  w-[300px] sm:w-[350px] border-2 border-[#bed1f37c] rounded-2xl backdrop-blur bg-[#628ff4]/10">
      <div className="border-2 flex border-white/70 py-1 px-3 rounded-2xl backdrop-blur bg-white/60">
        <svg
          class="w-6 h-6 text-gray-500 dark:text-white"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            fill-rule="evenodd"
            d="M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm-2 9a4 4 0 0 0-4 4v1a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-1a4 4 0 0 0-4-4h-4Z"
            clip-rule="evenodd"
          />
        </svg>

        <input
          type="text"
          placeholder="Write your namme"
          className="w-full outline-none"
        />
      </div>
      <div className="border-2 flex gap-1 border-white/70 py-1 px-3 rounded-2xl backdrop-blur bg-white/60">
        <svg
          class="w-6 h-6 text-gray-500 dark:text-white"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M2.038 5.61A2.01 2.01 0 0 0 2 6v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6c0-.12-.01-.238-.03-.352l-.866.65-7.89 6.032a2 2 0 0 1-2.429 0L2.884 6.288l-.846-.677Z" />
          <path d="M20.677 4.117A1.996 1.996 0 0 0 20 4H4c-.225 0-.44.037-.642.105l.758.607L12 10.742 19.9 4.7l.777-.583Z" />
        </svg>

        <input
          type="email"
          placeholder="Write your email"
          className="w-full outline-none"
        />
      </div>
      <div className="border-2 flex gap-1 border-white/70 py-1 px-3 rounded-2xl backdrop-blur h-[130px] bg-white/60">
        <svg
          class="w-6 h-6 text-gray-500 dark:text-white"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            fill-rule="evenodd"
            d="M14 4.182A4.136 4.136 0 0 1 16.9 3c1.087 0 2.13.425 2.899 1.182A4.01 4.01 0 0 1 21 7.037c0 1.068-.43 2.092-1.194 2.849L18.5 11.214l-5.8-5.71 1.287-1.31.012-.012Zm-2.717 2.763L6.186 12.13l2.175 2.141 5.063-5.218-2.141-2.108Zm-6.25 6.886-1.98 5.849a.992.992 0 0 0 .245 1.026 1.03 1.03 0 0 0 1.043.242L10.282 19l-5.25-5.168Zm6.954 4.01 5.096-5.186-2.218-2.183-5.063 5.218 2.185 2.15Z"
            clip-rule="evenodd"
          />
        </svg>

        <textarea
          name=""
          id=""
          placeholder="Write your mesage"
          className="w-full outline-none"
        ></textarea>
      </div>

      <button className="bg-gradient-to-r from-[#b683df] to-[#628ff4] text-white font-bold rounded-2xl">
        Submit
      </button>
    </form>
  );
}
