"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Upload, X } from "lucide-react"
import Link from "next/link"

export function ListingFormContent() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    price: "",
    images: [] as string[],
    location: "",
    condition: "",
    amenities: [] as string[],
  })

  const categories = ["Rooms", "Vehicles", "Gadgets", "Clothes", "Tools", "Sports"]
  const conditions = ["Like New", "Excellent", "Good", "Fair"]
  const amenitiesOptions = ["Free Delivery", "Insurance Included", "Flexible Dates", "Instant Booking"]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleAmenityToggle = (amenity: string) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      // In real app, upload to storage
      const newImages = Array.from(files).map((file) => URL.createObjectURL(file))
      setFormData((prev) => ({ ...prev, images: [...prev.images, ...newImages] }))
    }
  }

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }))
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">List Your Item</h1>
          <p className="text-muted-foreground">Start earning by renting out your items</p>
        </div>

        {/* Progress Steps */}
        <div className="flex gap-4 mb-12">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  s <= step ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                {s}
              </div>
              {s < 4 && <div className={`h-1 w-12 ${s < step ? "bg-accent" : "bg-muted"}`} />}
            </div>
          ))}
        </div>

        {/* Form Steps */}
        <Card className="p-8 mb-8">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-6">Basic Information</h2>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Item Title</label>
                <Input
                  name="title"
                  placeholder="e.g., MacBook Pro 16-inch"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="h-12"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-3 py-3 border border-border rounded-lg bg-background"
                  >
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Condition</label>
                  <select
                    name="condition"
                    value={formData.condition}
                    onChange={handleInputChange}
                    className="w-full px-3 py-3 border border-border rounded-lg bg-background"
                  >
                    <option value="">Select condition</option>
                    {conditions.map((cond) => (
                      <option key={cond} value={cond}>
                        {cond}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  name="description"
                  placeholder="Describe your item in detail..."
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Location</label>
                <Input
                  name="location"
                  placeholder="City, State"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="h-12"
                />
              </div>
            </div>
          )}

          {/* Step 2: Pricing & Availability */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-6">Pricing & Availability</h2>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Daily Rental Price</label>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">$</span>
                  <Input
                    name="price"
                    type="number"
                    placeholder="0.00"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="h-12 text-2xl"
                  />
                  <span className="text-muted-foreground">/day</span>
                </div>
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-sm text-muted-foreground mb-2">Pricing Tips:</p>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Research similar items in your area</li>
                  <li>• Consider item condition and demand</li>
                  <li>• Rentle takes 20% commission</li>
                  <li>• You earn: ${formData.price ? (Number(formData.price) * 0.8).toFixed(2) : "0.00"}/day</li>
                </ul>
              </div>

              <div>
                <label className="block text-sm font-medium mb-3">Availability</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="availability" defaultChecked className="w-4 h-4" />
                    <span>Available immediately</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="availability" className="w-4 h-4" />
                    <span>Available from a specific date</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Photos */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-6">Add Photos</h2>
              </div>

              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="font-medium mb-2">Upload photos of your item</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Add at least 3 photos. High-quality photos get more bookings!
                </p>
                <label>
                  <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
                  <Button variant="outline" className="cursor-pointer bg-transparent">
                    Choose Photos
                  </Button>
                </label>
              </div>

              {/* Image Preview */}
              {formData.images.length > 0 && (
                <div>
                  <p className="text-sm font-medium mb-3">Uploaded Photos ({formData.images.length})</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {formData.images.map((image, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={image || "/placeholder.svg"}
                          alt={`Preview ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                        <button
                          onClick={() => removeImage(index)}
                          className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 4: Amenities & Review */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-6">Amenities & Review</h2>
              </div>

              <div>
                <label className="block text-sm font-medium mb-3">What's included?</label>
                <div className="grid md:grid-cols-2 gap-3">
                  {amenitiesOptions.map((amenity) => (
                    <label
                      key={amenity}
                      className="flex items-center gap-2 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50"
                    >
                      <input
                        type="checkbox"
                        checked={formData.amenities.includes(amenity)}
                        onChange={() => handleAmenityToggle(amenity)}
                        className="w-4 h-4"
                      />
                      <span>{amenity}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Review Summary */}
              <div className="bg-muted/50 p-6 rounded-lg space-y-4">
                <h3 className="font-bold">Listing Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Title:</span>
                    <span className="font-medium">{formData.title || "Not set"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Category:</span>
                    <span className="font-medium">{formData.category || "Not set"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Price:</span>
                    <span className="font-medium">${formData.price || "0"}/day</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Photos:</span>
                    <span className="font-medium">{formData.images.length} uploaded</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Navigation Buttons */}
        <div className="flex gap-4 justify-between">
          <Button variant="outline" onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1}>
            Previous
          </Button>

          {step < 4 ? (
            <Button onClick={() => setStep(step + 1)}>Next</Button>
          ) : (
            <Link href="/dashboard/listings">
              <Button>Publish Listing</Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
