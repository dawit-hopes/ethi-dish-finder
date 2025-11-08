import { useState, useRef } from "react";
import { Upload, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import doroWatImg from "@/assets/doro-wat.jpg";
import injeraImg from "@/assets/injera.jpg";
import tibsImg from "@/assets/tibs.jpg";
import shiroImg from "@/assets/shiro.jpg";
import kitfoImg from "@/assets/kitfo.jpg";

const ETHIOPIAN_DISHES = [
  { name: "Doro Wat", image: doroWatImg, description: "Spicy chicken stew" },
  { name: "Injera", image: injeraImg, description: "Spongy flatbread" },
  { name: "Tibs", image: tibsImg, description: "Sautéed meat & vegetables" },
  { name: "Shiro", image: shiroImg, description: "Chickpea stew" },
  { name: "Kitfo", image: kitfoImg, description: "Minced raw beef" },
];

const Index = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [isIdentifying, setIsIdentifying] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [identifiedDish, setIdentifiedDish] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFile = (file: File) => {
    // Validate file type
    const validTypes = ["image/jpeg", "image/jpg", "image/png"];
    if (!validTypes.includes(file.type)) {
      toast.error("Please upload a JPG, JPEG, or PNG image");
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error("File size must be less than 10MB");
      return;
    }

    // Read and display the image
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageUrl = e.target?.result as string;
      setUploadedImage(imageUrl);
      identifyDish();
    };
    reader.readAsDataURL(file);
  };

  const identifyDish = () => {
    setIsIdentifying(true);
    setIdentifiedDish(null);

    // Simulate AI identification with random delay
    setTimeout(() => {
      const randomDish = ETHIOPIAN_DISHES[Math.floor(Math.random() * ETHIOPIAN_DISHES.length)];
      setIdentifiedDish(randomDish.name);
      setIsIdentifying(false);
      toast.success(`Identified: ${randomDish.name}!`);
    }, 2000);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const resetUpload = () => {
    setUploadedImage(null);
    setIdentifiedDish(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <header className="py-16 px-4 text-center animate-fade-in">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 flex items-center justify-center gap-3">
          Ethiopian Dish Identifier 🇪🇹
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground">
          Which Ethiopian dish should I identify today?
        </p>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Upload Section */}
        <section className="max-w-2xl mx-auto animate-fade-in mb-16">
          <Card className="shadow-[var(--shadow-soft)] bg-card">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-center mb-6 text-card-foreground">
                Upload Your Dish Photo
              </h2>

              {/* Upload Area */}
              <div
                onDragEnter={handleDragEnter}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300 ${
                  isDragging
                    ? "border-primary bg-primary/5 scale-105"
                    : "border-border hover:border-primary/50"
                }`}
              >
                {uploadedImage ? (
                  <div className="space-y-4">
                    <div className="relative max-w-md mx-auto rounded-lg overflow-hidden">
                      <img
                        src={uploadedImage}
                        alt="Uploaded dish"
                        className="w-full h-auto"
                      />
                    </div>

                    {isIdentifying ? (
                      <div className="flex items-center justify-center gap-3 text-primary">
                        <Loader2 className="w-6 h-6 animate-spin-slow" />
                        <span className="text-lg font-medium">Identifying dish...</span>
                      </div>
                    ) : identifiedDish ? (
                      <div className="animate-scale-in">
                        <div className="bg-secondary/10 border-2 border-secondary rounded-lg p-6 mb-4">
                          <p className="text-sm text-muted-foreground mb-2">Identified as:</p>
                          <p className="text-3xl font-bold text-secondary">{identifiedDish}</p>
                        </div>
                        <Button onClick={resetUpload} variant="outline" size="lg">
                          Try Another Image
                        </Button>
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                      <Upload className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <p className="text-lg font-medium text-foreground mb-2">
                        Drag & drop your image here
                      </p>
                      <p className="text-sm text-muted-foreground mb-4">or</p>
                      <Button onClick={handleUploadClick} size="lg">
                        Choose File
                      </Button>
                    </div>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".jpg,.jpeg,.png"
                  onChange={handleFileInput}
                  className="hidden"
                />
              </div>

              {/* Supported Formats */}
              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  Supported formats: <span className="font-medium text-foreground">JPG, JPEG, PNG</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Maximum file size: 10MB
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Sample Dishes Section */}
        <section className="mt-16 animate-scale-in">
          <h2 className="text-3xl font-bold text-center mb-8 text-foreground">
            Supported Dishes
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {ETHIOPIAN_DISHES.map((dish) => (
              <Card
                key={dish.name}
                className="overflow-hidden hover:shadow-[var(--shadow-hover)] transition-all duration-300 hover:-translate-y-1 bg-card"
              >
                <CardContent className="p-0">
                  <div className="aspect-square relative overflow-hidden">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3 text-center">
                    <h3 className="font-semibold text-card-foreground">{dish.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{dish.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-secondary py-8 mt-16 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <p className="text-foreground">
            Made with <span className="text-primary">❤️</span> in Ethiopia
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
