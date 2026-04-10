import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Camera, Home } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useParams, usePathname } from "next/navigation";

function OtherForm() {
  const path = usePathname();
  const [images, setImages] = useState<File[]>([]);
  const [imageError, setImageError] = useState(false);
  const { categories: categoryParams } = useParams();
  const pathSegments = ((categoryParams as string[]) || []).map((segment) =>
    decodeURIComponent(segment)
  );

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newImages = Array.from(e.target.files);
      setImages([...images, ...newImages]);
      setImageError(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (images.length === 0) {
      setImageError(true);
      return;
    }
    // Handle form submission
  };

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="mx-auto w-fit space-y-gutter-default py-space-4">
        <h1 className="text-center text-2xl font-bold">
          Now choose the right category for your <br /> ad:
        </h1>
        <Breadcrumb className=" max-w-fit">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/post-ad/select-category">
                <Home size={18} />
              </BreadcrumbLink>
            </BreadcrumbItem>
            {pathSegments.map((segment, i) => (
              <BreadcrumbItem key={i}>
                <BreadcrumbSeparator />
                <BreadcrumbLink
                  href={`/post-ad/${pathSegments.slice(0, i + 1).join("/")}`}
                >
                  <BreadcrumbPage
                    className={cn(
                      "font-semibold font-inter capitalize",
                      path.endsWith(encodeURIComponent(segment)) &&
                        "text-primary"
                    )}
                  >
                    {segment}
                  </BreadcrumbPage>
                </BreadcrumbLink>
              </BreadcrumbItem>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <Card className="w-full max-w-md">
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-6 font-inter">
            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title">
                Title <span className="text-red-500">*</span>
              </Label>
              <Input
                id="title"
                placeholder="Title"
                className="border-gray-300"
              />
            </div>

            {/* Image Upload */}
            <div className="space-y-2">
              <Label>
                Photos <span className="text-red-500">*</span>
              </Label>
              <div
                className={cn(
                  "border-2 border-dashed rounded-md p-4 text-center cursor-pointer hover:bg-gray-50 transition-colors",
                  imageError ? "border-red-500" : "border-gray-300"
                )}
              >
                <Input
                  type="file"
                  id="images"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
                <label htmlFor="images" className="cursor-pointer block">
                  <div className="flex flex-col items-center justify-center py-3">
                    <Camera className="h-8 w-8 text-primary-50 mb-2"   />
                    <span className="text-primary-50 font-medium font-inter">
                      Add Pictures
                    </span>
                  </div>
                </label>
              </div>
              {imageError && (
                <p className="text-red-500 text-sm">
                  You are required to upload at least one picture
                </p>
              )}

              {/* Preview uploaded images */}
              {images.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {images.map((image, index) => (
                    <div
                      key={index}
                      className="relative w-16 h-16 rounded-md overflow-hidden"
                    >
                      <Image
                        src={URL.createObjectURL(image)}
                        alt={`Preview ${index}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Phone Number */}
            <div className="space-y-2">
              <Label htmlFor="phone">Phone number </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="Phone number"
                className="border-gray-300"
              />
            </div>

            {/* Price */}
            <div className="space-y-2">
              <Label htmlFor="price">
                Price <span className="text-red-500">*</span>
              </Label>
              <Input
                id="price"
                type="number"
                placeholder="Price"
                className="border-gray-300 pr-16"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">
                Describe your electronic item{" "}
                <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="description"
                placeholder="Describe your electronic item"
                required
                className="min-h-[150px] border-gray-300"
              />
            </div>

            {/* Submit Button */}
            <Button type="submit" className="w-full font-semibold text-white">
              Post Listing
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default OtherForm;
