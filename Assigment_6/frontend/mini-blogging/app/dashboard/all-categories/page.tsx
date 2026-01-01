"use client";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Edit2, LucideDelete } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { useGettingAllCategories } from "@/app/_services/queries";

type dataProps = {
  id: string;
  categoryName: string;
}[];
export default function TableDemo() {
  const [open, setOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [updatedName, setUpdatedName] = useState("");

  const { data, isError, isPending } = useGettingAllCategories();
  const [res, setData] = useState<dataProps>([]);
  console.log(data?.data);

  const handleEdit = (item: any) => {
    setSelectedCategory(item);
    setUpdatedName(item.categoryName);
    setOpen(true);
  };

  const handleSave = () => {
    console.log("Updated Category:", {
      id: selectedCategory.id,
      categoryName: updatedName,
    });

    setOpen(false);
  };

  return (
    <div className="flex justify-center px-4">
      <Card className="w-full max-w-2xl shadow-xl flex rounded-2xl border border-gray-200">
        <CardHeader className="pb-4">
          <CardTitle className="text-3xl items-center font-bold tracking-tight">
            Categories List
          </CardTitle>
        </CardHeader>

        <CardContent>
          {/* Loading state */}
          {isPending && <p className="text-center py-4">Loading...</p>}

          {/* Error state */}
          {isError && (
            <p className="text-center text-red-600 py-4">
              Failed to load categories.
            </p>
          )}

          {/* Table */}
          {!isPending && !isError && (
            <Table>
              <TableCaption className="text-gray-500">
                A list of your categories.
              </TableCaption>

              <TableHeader>
                <TableRow>
                  <TableHead className="w-1/2 font-semibold text-gray-700">
                    Category Name
                  </TableHead>
                  <TableHead className="w-24 font-semibold text-gray-700">
                    Edit
                  </TableHead>
                  <TableHead className="w-24 font-semibold text-gray-700">
                    Delete
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {data?.data?.data.length > 0 ? (
                  data.data.data.map((item: any) => (
                    <TableRow
                      key={item.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <TableCell className="font-medium">
                        {item.categoryName}
                      </TableCell>

                      <TableCell className="text-center">
                        <Edit2
                          onClick={() => handleEdit(item)}
                          className="h-5 w-5 cursor-pointer hover:text-blue-600 transition"
                        />
                      </TableCell>

                      <TableCell className="text-center">
                        <LucideDelete className="h-5 w-5 cursor-pointer hover:text-red-600 transition" />
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={3}
                      className="text-center text-gray-500 py-4"
                    >
                      No Data Found!
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Category</DialogTitle>
          </DialogHeader>

          <div className="space-y-3 mt-3">
            <label className="text-sm font-medium">Category Name</label>
            <Input
              value={updatedName}
              onChange={(e) => setUpdatedName(e.target.value)}
            />
          </div>

          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
