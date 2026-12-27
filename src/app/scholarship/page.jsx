"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState, useEffect, useCallback, useMemo } from "react";
import { X, Search } from "lucide-react";
import { toast } from "sonner";

import {
  createScholarship,
  getScholarships,
} from "../../../actions/scholarshipActions";

function getDeadlineStatus(deadline) {
  const now = new Date();
  const due = new Date(deadline);
  const diffDays = Math.ceil((due - now) / (1000 * 60 * 60 * 24));

  if (Number.isNaN(diffDays)) {
    return { label: "Open", className: "bg-gray-100 text-gray-700" };
  }
  if (diffDays < 0) {
    return { label: "Closed", className: "bg-red-100 text-red-700" };
  }
  if (diffDays <= 14) {
    return {
      label: `Closing Soon (${diffDays}d)`,
      className: "bg-amber-100 text-amber-800",
    };
  }
  return { label: "Active", className: "bg-green-100 text-green-700" };
}

export default function ScholarshipsPage() {
  const [scholarships, setScholarships] = useState([]);
  const [selectedScholarship, setSelectedScholarship] = useState(null);
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");

  const loadScholarships = useCallback(async () => {
    const loadedScholarships = await getScholarships();
    setScholarships(loadedScholarships);
  }, []);

  useEffect(() => {
    loadScholarships();
  }, [loadScholarships]);

  const availableTags = useMemo(() => {
    const tagSet = new Set();
    scholarships.forEach((s) => {
      if (Array.isArray(s.tags)) {
        s.tags.forEach((t) => tagSet.add(t));
      }
    });
    return ["All", ...Array.from(tagSet)];
  }, [scholarships]);

  const filteredScholarships = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return scholarships.filter((scholarship) => {
      const matchesTag =
        selectedTag === "All" || scholarship.tags?.includes(selectedTag);
      const matchesQuery =
        !query ||
        scholarship.title?.toLowerCase().includes(query) ||
        scholarship.description?.toLowerCase().includes(query) ||
        scholarship.eligibility?.toLowerCase().includes(query) ||
        scholarship.tags?.some((t) => t.toLowerCase().includes(query));
      return matchesTag && matchesQuery;
    });
  }, [scholarships, searchQuery, selectedTag]);

  const handleTagInput = (e) => {
    if (e.key === "Enter" && tagInput.trim() !== "") {
      e.preventDefault();
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleCreateScholarship = async (formData) => {
    try {
      formData.append("tags", JSON.stringify(tags));
      const res = await createScholarship(formData);
      setTags([]);
      loadScholarships();
      if (res.success) {
        toast.success("Scholarship created successfully");
      } else {
        toast.error("Failed to create scholarship");
      }
    } catch (err) {
      toast.error("Failed to create scholarship");
    }
  };

  return (
    <div className="container mx-auto p-4 mt-12 pb-20">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Scholarships</h1>
          <p className="text-sm text-muted-foreground">
            Discover grants, fellowships, and funding opportunities
          </p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button>Create Scholarship</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Scholarship</DialogTitle>
              <DialogDescription>
                Fill in the details for the new scholarship opportunity.
              </DialogDescription>
            </DialogHeader>
            <form action={handleCreateScholarship}>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="title" className="text-right">
                    Title
                  </Label>
                  <Input id="title" name="title" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">
                    Description
                  </Label>
                  <Textarea
                    id="description"
                    name="description"
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="applyLink" className="text-right">
                    Apply Link
                  </Label>
                  <Input id="applyLink" name="applyLink" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="deadline" className="text-right">
                    Deadline
                  </Label>
                  <Input
                    id="deadline"
                    name="deadline"
                    type="date"
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="eligibility" className="text-right">
                    Eligibility
                  </Label>
                  <Textarea
                    id="eligibility"
                    name="eligibility"
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="tags" className="text-right">
                    Tags
                  </Label>
                  <div className="col-span-3">
                    <Input
                      id="tags"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={handleTagInput}
                      placeholder="Type a tag and press Enter"
                      className="mb-2"
                    />
                    <div className="flex flex-wrap gap-2">
                      {tags.map((tag, index) => (
                        <span
                          key={index}
                          className="bg-primary text-primary-foreground px-2 py-1 rounded-full text-sm flex items-center"
                        >
                          {tag}
                          <button
                            type="button"
                            onClick={() => removeTag(tag)}
                            className="ml-1 focus:outline-none"
                          >
                            <X size={14} />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Create Scholarship</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col gap-3 mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search scholarships by title, eligibility, or tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        {availableTags.length > 1 && (
          <div className="flex flex-wrap gap-2">
            {availableTags.map((tag) => (
              <Button
                key={tag}
                type="button"
                size="sm"
                variant={selectedTag === tag ? "default" : "outline"}
                onClick={() => setSelectedTag(tag)}
              >
                {tag}
              </Button>
            ))}
          </div>
        )}
      </div>

      {filteredScholarships.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground border border-dashed rounded-lg">
          No scholarships match your search criteria.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredScholarships.map((scholarship) => {
            const status = getDeadlineStatus(scholarship.deadline);
            return (
              <Card
                key={scholarship._id}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => setSelectedScholarship(scholarship)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle>{scholarship.title}</CardTitle>
                    <Badge className={`shrink-0 ${status.className}`}>
                      {status.label}
                    </Badge>
                  </div>
                  <CardDescription>
                    Deadline:{" "}
                    {new Date(scholarship.deadline).toLocaleDateString()}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="line-clamp-3">{scholarship.description}</p>
                </CardContent>
                <CardFooter>
                  <p className="text-sm text-muted-foreground">
                    Tags: {scholarship.tags.join(", ")}
                  </p>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}

      {selectedScholarship && (
        <Dialog
          open={!!selectedScholarship}
          onOpenChange={() => setSelectedScholarship(null)}
        >
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{selectedScholarship.title}</DialogTitle>
              <DialogDescription>
                Deadline:{" "}
                {new Date(selectedScholarship.deadline).toLocaleDateString()}
              </DialogDescription>
            </DialogHeader>
            <div className="mt-4">
              <h3 className="font-semibold">Description:</h3>
              <p>{selectedScholarship.description}</p>
            </div>
            <div className="mt-4">
              <h3 className="font-semibold">Eligibility:</h3>
              <p>{selectedScholarship.eligibility}</p>
            </div>
            <div className="mt-4">
              <h3 className="font-semibold">Tags:</h3>
              <p>{selectedScholarship.tags.join(", ")}</p>
            </div>
            <DialogFooter>
              <Button asChild>
                <a
                  href={selectedScholarship.applyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Application
                </a>
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
