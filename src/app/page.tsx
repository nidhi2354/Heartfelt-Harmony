"use client";

import { useState, useRef, type ChangeEvent } from "react";
import Image from "next/image";
import { Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Confetti from "@/components/Confetti";
import FallingHearts from "@/components/FallingHearts";
import MusicPlayer from "@/components/MusicPlayer";
import { PlaceHolderImages } from "@/lib/placeholder-images";

type Step = "initial" | "yes-form" | "yes-card" | "no";

export default function Home() {
  const [step, setStep] = useState<Step>("initial");
  const [name, setName] = useState("");
  const [picture, setPicture] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const defaultAvatar = PlaceHolderImages.find(p => p.id === "default-avatar");

  const handleYesClick = () => {
    setStep("yes-form");
  };

  const handleNoClick = () => {
    setStep("no");
    setTimeout(() => {
      setStep("initial");
      // Reset button position after the sad message disappears
      const noButton = document.getElementById('no-button');
      if (noButton) {
        noButton.style.position = 'relative';
        noButton.style.top = 'auto';
        noButton.style.left = 'auto';
      }
    }, 3000);
  };
  
  const handleNoMouseOver = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (step !== 'initial') return;
    const button = e.currentTarget;
    const { innerWidth, innerHeight } = window;
    const buttonRect = button.getBoundingClientRect();

    const newTop = Math.random() * (innerHeight - buttonRect.height);
    const newLeft = Math.random() * (innerWidth - buttonRect.width);

    button.style.position = 'absolute';
    button.style.top = `${newTop}px`;
    button.style.left = `${newLeft}px`;
  };

  const handlePictureUpload = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setPicture(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      setStep("yes-card");
    }
  };

  const reset = () => {
    setStep("initial");
    setName("");
    setPicture(null);
    const noButton = document.getElementById('no-button');
    if (noButton) {
        noButton.style.position = 'relative';
        noButton.style.top = 'auto';
        noButton.style.left = 'auto';
      }
  };

  const renderInitial = () => (
    <div className="text-center space-y-8 animate-in fade-in zoom-in duration-500">
      <h1 className="text-5xl md:text-7xl font-headline text-primary-foreground dark:text-foreground drop-shadow-lg">
        Are you my Valentine?
      </h1>
      <div className="flex justify-center items-center gap-4 relative h-16">
        <Button size="lg" onClick={handleYesClick} className="px-10 py-6 text-lg z-10">
          Yes
        </Button>
        <Button
          id="no-button"
          size="lg"
          variant="secondary"
          onClick={handleNoClick}
          onMouseOver={handleNoMouseOver}
          className="px-10 py-6 text-lg transition-all duration-300 ease-in-out"
        >
          No
        </Button>
      </div>
    </div>
  );

  const renderNo = () => (
    <div className="text-center animate-in fade-in zoom-in duration-500">
      <h2 className="text-4xl md:text-6xl font-headline text-muted-foreground">
        Oh no! 😢
      </h2>
      <p className="mt-4 text-lg">Better luck next time!</p>
    </div>
  );

  const renderYesForm = () => (
    <Card className="w-full max-w-md animate-in fade-in-50 slide-in-from-bottom-10 duration-500 shadow-2xl bg-card/80 dark:bg-card/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-center text-3xl font-headline">
          Yay! Let's make it official!
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleCreateCard} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-lg">Your Name</Label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Valentine"
              required
              className="py-6 text-lg"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="picture" className="text-lg">Your Picture (optional)</Label>
            <Input
              id="picture"
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handlePictureUpload}
              className="py-3 text-base file:text-primary file:font-semibold"
            />
          </div>
          <Button type="submit" size="lg" className="w-full py-6 text-lg">
            <Heart className="mr-2" /> Create My Valentine Card
          </Button>
        </form>
      </CardContent>
    </Card>
  );

  const renderYesCard = () => (
    <>
      <Confetti />
      <div className="flex flex-col items-center gap-8">
        <Card className="w-full max-w-md text-center animate-in fade-in zoom-in-90 duration-700 shadow-2xl bg-card/90 dark:bg-card/90 backdrop-blur-sm">
          <CardHeader>
            <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-primary shadow-lg">
              <Image
                src={picture || defaultAvatar?.imageUrl || "/placeholder.jpg"}
                alt={name || "Valentine"}
                fill
                className="object-cover"
                data-ai-hint={picture ? undefined : defaultAvatar?.imageHint}
                sizes="200px"
              />
            </div>
          </CardHeader>
          <CardContent className="space-y-4 pt-0">
            <p className="text-3xl md:text-4xl font-headline">
              Happy Valentine's Day,
            </p>
            <p className="text-4xl md:text-5xl font-headline text-primary">
              {name}! ❤️
            </p>
          </CardContent>
        </Card>
        <Button onClick={reset} variant="ghost">Create another card?</Button>
      </div>
    </>
  );

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 overflow-hidden relative">
      <FallingHearts />
      <MusicPlayer />
      {step === "initial" && renderInitial()}
      {step === "no" && renderNo()}
      {step === "yes-form" && renderYesForm()}
      {step === "yes-card" && renderYesCard()}
    </main>
  );
}
