import { useEffect, useState } from "react";
import "remixicon/fonts/remixicon.css";
import "animate.css";
import { ToastContainer, toast } from "react-toastify";

const datas = [
  {
    label: "Illustration",
    value: "illustration",
    url: "https://api.dicebear.com/7.x/avataaars/svg?seed=",
  },
  {
    label: "Cartoon",
    value: "cartoon",
    url: "https://api.dicebear.com/7.x/adventurer/svg?seed=",
  },
  {
    label: "Sketchy",
    value: "sketchy",
    url: "https://api.dicebear.com/7.x/croodles/svg?seed=",
  },
  {
    label: "Robots",
    value: "robots",
    url: "https://api.dicebear.com/7.x/bottts/svg?seed=",
  },
  {
    label: "Art",
    value: "art",
    url: "https://api.dicebear.com/7.x/pixel-art/svg?seed=",
  },
  {
    label: "Male",
    value: "male",
    url: "https://randomuser.me/api/portraits/men/",
  },
  {
    label: "Female",
    value: "female",
    url: "https://randomuser.me/api/portraits/women/",
  },
];

function App() {
  const [src, setSrc] = useState("");
  const [option, setOption] = useState("illustration");

  const generateImage = () => {
    const data = datas.find((item) => item.value === option);

    if (data.value === "male" || data.value === "female") {
      const randomNumber = Math.floor(Math.random() * 100);
      setSrc(`${data.url}${randomNumber}.jpg`);
    } else {
      const uniqueValue = Date.now();
      setSrc(`${data.url}${uniqueValue}.jpg`);
    }
  };

  const onOptionChange = (e) => {
    setOption(e.target.value);
  };

  const download = (src) => {
    const a = document.createElement("a");
    a.href = src;
    a.download = `${Date.now()}.jpg`;
    a.click();
    a.remove();
  };

  const Copy = () => {
    navigator.clipboard.writeText(src);
    toast.success("Image url copied!");
  };

  useEffect(() => generateImage(), [option]);

  return (
    <>
      <div className="overflow_hidden flex items-center justify-center max-h-screen min-h-screen text-white bg-gradient-to-br from-slate-900 via-slate-700 to-slate-900 animate__animated animate__fadeIn">
        <div className="lg:border-2 lg:border-slate-600 lg:rounded-xl px-12 py-8 flex flex-col items-center w-full max-w-md shadow-2xl backdrop-blur-2xl animate__animated animate__bounceIn animate-delay-3s">
          <img
            src={
              src ||
              "https://img.freepik.com/premium-vector/male-face-avatar-icon-set-flat-design-social-media-profiles_1281173-3806.jpg"
            }
            alt="avatar image"
            className="h-35 w-35 object-cover rounded-[50%] shadow-emerald-300 shadow-lg"
          />

          <div className="text-center mt-4 mb-5">
            <h1 className="text-2xl font-bold tracking-wide">
              Avatar Generator
            </h1>
            <p className="text-sm text-gray-300 font-medium">
              Generate unlimited avatars for your website
            </p>
          </div>

          <div className="flex flex-col gap-3 w-full">
            <select
              name=""
              id=""
              value={option}
              onChange={onOptionChange}
              className="bg-slate-900 shadow-lg w-full px-4 py-2 rounded-md"
            >
              {datas.map((item, index) => (
                <option value={item.value} key={index}>
                  {item.label}
                </option>
              ))}
            </select>

            <div className="bg-slate-900 shadow-xl w-full px-4 py-2 rounded-md overflow-hidden text-sm">
              {src}
            </div>
          </div>

          {/* buttons */}
          <div className=" flex flex-col md:gap-4 md:flex-row gap-2 w-full mt-5">
            <button
              className="flex-1 bg-linear-to-r from-pink-800 to-red-500 py-2 rounded-md hover:cursor-pointer"
              onClick={generateImage}
            >
              <i className="ri-arrow-right-up-line mr-1"></i>Change
            </button>
            <button
              className="flex-1 bg-linear-to-r from-green-600 to-cyan-700 p-2 rounded-md hover:cursor-pointer"
              onClick={download}
            >
              <i className="ri-download-line mr-1"></i>Downlaod
            </button>
            <button
              className="flex-1 bg-linear-to-r from-orange-600 to-amber-500 py-2 rounded-md hover:cursor-pointer"
              onClick={Copy}
            >
              <i className="ri-file-copy-line mr-1"></i>Copy
            </button>
          </div>
        </div>
        <ToastContainer />
      </div>
    </>
  );
}

export default App;
