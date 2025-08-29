import {useState,React} from 'react'
import axios from "axios";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";



function Processing({model, setModel}) {
    console.log("Model in Processing:", model);
    const [image, setImage] = useState(null);
    const [result, setResult] = useState(null);
    const [calculating, setCalculating] = useState(false);
    const [calcul, setCalcul] = useState(null);

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
        const formData = new FormData();
        formData.append('image', file);
        formData.append('model', model);
        console.log(image);
        axios.post('http://localhost:5000/api/process', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        }).then(response => {
            setResult(`data:image/png;base64,${response.data.processedImage}`);
            //setResult(response.data.processedImage); // Assuming the backend returns the processed image URL
            setCalcul(JSON.stringify(response.data.results));
            console.log(response.data);
        }).catch(error => {
            console.error('There was an error processing the image!', error);
        });
    }
  };
const myObject = {
  name: "Alice",
  age: 30,
  city: "New York"
};
const jsonString = JSON.stringify(myObject);
  return (
    <div className="flex min-h-screen overflow-hidden">
        
        <div className="w-[75%] flex flex-col bg-gray-200">
          <h1 className="mt-4 text-black text-2xl text-center">Insérez une image</h1>
          <div className="flex items-center justify-center gap-5 mt-4">
            <div className="flex items-center justify-center p-6">
                <label className="w-96 h-96 flex items-center justify-center border-2 border-dashed border-gray-400 rounded-2xl cursor-pointer overflow-hidden shadow-md hover:border-blue-500 transition">
                    {image ? (
                    <img
                        src={image}
                        alt="Uploaded"
                        className="w-full h-full object-cover"
                    />
                    ) : (
                    <span className="text-gray-500">Clique ou dépose une image</span>
                    )}
                    <input type="file" accept="image/*" className="hidden" onChange={handleChange} />
                </label>
            </div>
            <div className="flex items-center justify-center p-6">
                <label className="w-96 h-96 flex items-center justify-center border-2 border-dashed border-gray-400 rounded-2xl cursor-pointer overflow-hidden shadow-md hover:border-blue-500 transition">
                    {result ? (
                    <img
                        src={result}
                        alt="Result"
                        className="w-full h-full object-cover"
                    />
                    ) : (
                    <span className="text-gray-500">Résultat</span>
                    )}
                </label>
            </div>
          
          </div>
        </div>

        <div className='w-[25%] flex flex-col bg-gray-300'>
          <h2 className="text-2xl font-bold text-black mt-2 text-center p-4">
              Résultats
            </h2>
            <div className='bg-white shadow-lg w-full h-full mt-4'>
                    {calcul ? (<p>{calcul}</p>) : (<p className="text-gray-500">Aucun calcul effectué</p>)}
            </div>
        </div>
      </div>
  )
}

export default Processing