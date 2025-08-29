import React from 'react'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {Button} from "@/components/ui/button"
import { useNavigate } from 'react-router-dom';


function Models({model, setModel}) {
  const navigate = useNavigate();
  const GoToTesting = async (e,modele) => {
    e.preventDefault();
    setModel(modele);
    navigate('/processing');
  };
  return (
    <div className="flex flex-col bg-gray-500 min-h-screen">
          <div className="p-6 shadow-md bg-purple-600 text-white text-center">
          <h2>Bienvenue dans l'appliaction de détection des fissures!</h2>
          </div>
          <div className="p-6 shadow-md bg-blue-500 text-white">
          <p className='text-2xl text-center'>Choisissez le type de modèles que vous voulez tester</p>
          <div className="flex items-center justify-center gap-10 mt-4">
          <Card className="w-[300px]">
            <CardHeader>
              <CardTitle>MobileNetV2</CardTitle>
              <CardDescription>Modèle de classification des images</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Ce modèle permet de classer les images en différentes catégories.</p>
            </CardContent>
            <CardFooter>
              <Button onClick={(e) => (GoToTesting)(e, "mobilenetv2")}>Tester le modèle</Button>
            </CardFooter>
          </Card>
          <Card className="w-[300px]">
            <CardHeader>
              <CardTitle>ResNet50</CardTitle>
              <CardDescription>Modèle de classification des images</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Ce modèle permet de classer les images en différentes catégories.</p>
            </CardContent>
            <CardFooter>
              <Button onClick={(e) => GoToTesting(e,"mobilenetv2")}>Tester le modèle</Button>
            </CardFooter>
          </Card>
          <Card className="w-[300px]">
            <CardHeader>
              <CardTitle>InceptionV3</CardTitle>
              <CardDescription>Modèle de segmentation des images</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Ce modèle permet de classer les images en différentes catégories.</p>
            </CardContent>
            <CardFooter>
              <Button onClick={(e) => GoToTesting(e,"mobilenetv2")}>Tester le modèle</Button>
            </CardFooter>
          </Card>
          
          </div>
    
        </div>
          <div className="p-6 shadow-md bg-blue-700 text-white text-center">
          </div>
          <div className="p-6 shadow-md bg-blue-800 text-white text-center">
          </div>
          <div className="p-6 shadow-md bg-blue-900 text-white text-center">
          </div>
          <div className="p-6 shadow-md bg-purple-800 text-white text-center">
          </div>
      </div>
  )
}

export default Models