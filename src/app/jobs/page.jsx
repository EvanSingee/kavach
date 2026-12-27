"use client";

import { useMemo, useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import Link from "next/link";

const JOBS = [
  {
    id: 1,
    title: "PwC Women in Leadership Program",
    company: "PwC",
    sector: "Consulting, Finance, Business",
    location: "Global",
    salary: "Varies by position",
    apply_link: "https://www.pwc.com/ca/en/about-us/women-in-leadership.html",
  },
  {
    id: 2,
    title: "Flipkart Girls Wanna Code 6.0",
    company: "Flipkart",
    sector: "Technology, Engineering",
    location: "India (Remote/On-site)",
    salary: "Prize-based, Internship opportunities",
    apply_link:
      "https://unstop.com/hackathons/flipkart-girls-wanna-code-60-flipkart-1349594",
  },
  {
    id: 3,
    title: "Uber She++ Program",
    company: "Uber",
    sector: "Technology, Engineering",
    location: "India (Remote/On-site)",
    salary: "Varies by position",
    apply_link: "https://www.uber.com/in/en/careers/sheplusplus/",
  },
  {
    id: 4,
    title: "Google Women Techmakers Program",
    company: "Google",
    sector: "Technology",
    location: "Global",
    salary: "Varies by role",
    apply_link:
      "https://buildyourfuture.withgoogle.com/programs/women-techmakers/",
  },
  {
    id: 5,
    title: "Facebook (Meta) Women in Engineering Internship",
    company: "Meta (Facebook)",
    sector: "Technology, Engineering",
    location: "Global",
    salary: "Varies by role",
    apply_link: "https://www.metacareers.com/",
  },
  {
    id: 6,
    title: "IBM Women in Technology Internship Program",
    company: "IBM",
    sector: "Technology, Engineering, Data Science",
    location: "Global",
    salary: "Varies by role",
    apply_link: "https://www.ibm.com/watson/",
  },
  {
    id: 7,
    title: "LinkedIn Women's Engineering Internship",
    company: "LinkedIn",
    sector: "Technology",
    location: "Global",
    salary: "Varies by role",
    apply_link: "https://www.linkedin.com/jobs/",
  },
  {
    id: 8,
    title: "Deloitte Women's Leadership Program",
    company: "Deloitte",
    sector: "Consulting, Finance, Business",
    location: "U.S./Global",
    salary: "Varies by position",
    apply_link:
      "https://www2.deloitte.com/us/en/careers/women-in-leadership.html",
  },
  {
    id: 9,
    title: "Goldman Sachs Women's Internship Program",
    company: "Goldman Sachs",
    sector: "Finance, Investment Banking",
    location: "New York, NY (Global options available)",
    salary: "Varies by position",
    apply_link: "https://www.goldmansachs.com/careers/",
  },
  {
    id: 10,
    title: "Cisco Women in Technology Internship",
    company: "Cisco",
    sector: "Technology, Networking",
    location: "Global (Remote/On-site)",
    salary: "Varies by position",
    apply_link: "https://www.cisco.com/c/en/us/about/careers.html",
  },
];

const SECTOR_FILTERS = [
  "All",
  "Technology",
  "Engineering",
  "Consulting",
  "Finance",
  "Business",
];

function JobCard({ job }) {
  return (
    <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-dark">
          {job.title}
        </CardTitle>
        <p className="text-gray-600">{job.company}</p>
      </CardHeader>
      <CardContent className="flex-1">
        <Badge className="bg-pink-100 text-pink-800 mb-2">{job.sector}</Badge>
        <p className="text-gray-700">
          <span className="font-semibold">Location:</span> {job.location}
        </p>
        <p className="text-gray-700">
          <span className="font-semibold">Salary:</span> {job.salary}
        </p>
      </CardContent>
      <CardFooter>
        <Link href={job.apply_link} className="w-full" target="_blank">
          <Button className="w-full bg-[#dc2446] hover:bg-[#b81d3a] text-white">
            Apply Now
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSector, setActiveSector] = useState("All");

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return JOBS.filter((job) => {
      const matchesSector =
        activeSector === "All" ||
        job.sector.toLowerCase().includes(activeSector.toLowerCase());
      const matchesQuery =
        !query ||
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query) ||
        job.sector.toLowerCase().includes(query);
      return matchesSector && matchesQuery;
    });
  }, [searchQuery, activeSector]);

  return (
    <div className="mt-8 pb-20">
      <header className="bg-[#dc2446] p-6 shadow-md rounded-lg">
        <h1 className="text-3xl font-bold text-white">Empowering Careers</h1>
        <p className="text-white/85 mt-1 text-sm">
          Curated programs, internships, and leadership opportunities for women
        </p>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col gap-4 mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search by role, company, or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {SECTOR_FILTERS.map((sector) => (
              <Button
                key={sector}
                type="button"
                size="sm"
                variant={activeSector === sector ? "default" : "outline"}
                onClick={() => setActiveSector(sector)}
                className={
                  activeSector === sector
                    ? "bg-[#dc2446] hover:bg-[#b81d3a] text-white"
                    : ""
                }
              >
                {sector}
              </Button>
            ))}
            <span className="text-sm text-gray-500 ml-auto">
              Showing {filteredJobs.length} of {JOBS.length} opportunities
            </span>
          </div>
        </div>

        {filteredJobs.length === 0 ? (
          <div className="text-center py-16 text-gray-500 border border-dashed rounded-lg">
            No opportunities match your search or filter.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
