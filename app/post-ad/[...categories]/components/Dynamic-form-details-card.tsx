/* eslint-disable @typescript-eslint/no-explicit-any */
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { usePostAdContext } from "@/contexts/post-ad";
import { toReadableFormat } from "@/lib/utils";
import { EditIcon } from "lucide-react";
import React from "react";

const DynamicFormDetailsCard = () => {
  const { adData, setShowStaticForm } = usePostAdContext();
  return (
    <Card className="w-full max-w-3xl mx-auto shadow-lg">
      <CardHeader className="bg-slate-50 py-3 dark:bg-slate-800">
        <CardTitle className="relative">
          <h3 className="text-lg font-semibold">Ad Information</h3>
          <Button
            variant="link"
            onClick={() => setShowStaticForm(false)}
            className="absolute -right-4 top-0 text-gray-500 hover:text-gray-700"
          >
            <EditIcon size={20} />
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="space-y-3">
            {Object.entries(adData).map(([key, value]) => (
              <InfoItem key={key} label={key} value={value as any} />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DynamicFormDetailsCard;

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between">
      <div className="flex items-center gap-2 w-1/2 ">
        <span className="text-sm font-inter font-medium capitalize line-clamp-2">
          {toReadableFormat(label)}
        </span>
      </div>
      <div className="font-inter text-gray-400 text-sm w-1/2">
        {Array.isArray(value) ? (
          <div className="flex gap-2 flex-wrap justify-end">
            {value.map((key, i) => (
              <Badge key={i} variant={"outline"}>
                {key}
              </Badge>
            ))}
          </div>
        ) : typeof value === "boolean" ? (
          <div className="flex justify-end">
            {value ? (
              <Badge variant={"verified"}>Yes</Badge>
            ) : (
              <Badge variant={"destructive"}>No</Badge>
            )}
          </div>
        ) : (
          <p className="text-right">{value}</p>
        )}
      </div>
    </div>
  );
}
