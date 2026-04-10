"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Loader } from "lucide-react";
import { formSchema, ReraFormData, UserType } from "@/schema/rera-schema";
import { usePostAdContext } from "@/contexts/post-ad";

export default function ReraForm() {
  const [type, setType] = useState<UserType>("RERA_LANDLORD");
  const { reraFormData, setReraFormData } = usePostAdContext();

  const form = useForm<ReraFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userType: "RERA_LANDLORD",
      reraName: "",
      reraTitleDeedNumber: "",
      propertyStatus: "incomplete",
      submitted: false,
    },
  });

  useEffect(() => {
    if (!reraFormData) return;

    setType(reraFormData.userType);
    form.reset(reraFormData);
  }, [reraFormData]);

  const handleUserTypeChange = (value: UserType) => {
    setType(value);
    if (value === "RERA_LANDLORD") {
      form.reset({
        userType: "RERA_LANDLORD",
        reraName: "",
        reraTitleDeedNumber: "",
        propertyStatus: "incomplete",
        submitted: false,
      });
    } else {
      form.reset({
        userType: "RERA_AGENT",
        reraBrokerIdNumber: "",
        reraCompanyListerNumber: "",
        reraAgencyNumber: "",
        reraPermitNumber: "",
        submitted: false,
      });
    }
  };

  const onSubmit = (data: ReraFormData) => {
    setReraFormData({ ...data, submitted: true });
  };

  const handleSkip = () => {
    if (type === "RERA_LANDLORD") {
      form.reset({
        userType: "RERA_LANDLORD",
        reraName: "NA",
        reraTitleDeedNumber: "NA",
        propertyStatus: "incomplete",
        submitted: true,
      });
    } else {
      form.reset({
        userType: "RERA_AGENT",
        reraBrokerIdNumber: "NA",
        reraCompanyListerNumber: "NA",
        reraAgencyNumber: "NA",
        reraPermitNumber: "NA",
        submitted: true,
      });
    }

    setReraFormData(form.getValues());
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>RERA Registration</CardTitle>
        <CardDescription className="font-inter">
          Please select whether you are a Landlord or an Agent
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <RadioGroup
            value={type}
            onValueChange={(value) => handleUserTypeChange(value as UserType)}
            className="grid grid-cols-2 gap-4"
          >
            <div>
              <RadioGroupItem
                value="RERA_LANDLORD"
                id="RERA_LANDLORD"
                className="peer sr-only"
              />
              <Label
                htmlFor="RERA_LANDLORD"
                className="flex flex-col items-center justify-between rounded-md border font-inter font-medium bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
              >
                <span>Landlord</span>
              </Label>
            </div>
            <div>
              <RadioGroupItem
                value="RERA_AGENT"
                id="RERA_AGENT"
                className="peer sr-only"
              />
              <Label
                htmlFor="RERA_AGENT"
                className="flex flex-col items-center justify-between rounded-md border font-inter font-medium bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
              >
                <span>Agent</span>
              </Label>
            </div>
          </RadioGroup>

          {type && (
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4"
              >
                {type === "RERA_LANDLORD" && (
                  <>
                    <FormField
                      control={form.control}
                      name="reraName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Landlord Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter landlord name"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="reraTitleDeedNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Title Deed Number</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter title deed number"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="propertyStatus"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Property Status</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            value={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select property status" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="incomplete">
                                Incomplete
                              </SelectItem>
                              <SelectItem value="complete">Complete</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </>
                )}

                {type === "RERA_AGENT" && (
                  <>
                    <FormField
                      control={form.control}
                      name="reraBrokerIdNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Broker ID Number</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter broker ID number"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="reraCompanyListerNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Company Lister Number</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter company lister number"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="reraAgencyNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Agency Number</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter agency number"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="reraPermitNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Permit Number</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter permit number"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </>
                )}

                <Button type="submit" className="w-full">
                  {form.formState.isSubmitting ? (
                    <Loader className="animate-spin" />
                  ) : (
                    "Submit"
                  )}
                </Button>

                <Button
                  className="w-full"
                  onClick={handleSkip}
                  type="button"
                  variant="outline"
                >
                  Skip this step
                </Button>
              </form>
            </Form>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
