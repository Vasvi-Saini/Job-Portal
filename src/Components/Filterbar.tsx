"use client";
import * as Slider from "@radix-ui/react-slider";
import { Button, Card, RadioGroup, Text } from "@radix-ui/themes";
import { Funnel } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";

export default function FilterBar() {
  // const { employmentType, setEmploymentType, jobType, setJobType } =
  //   useFilterContext();
  const router = useRouter();
  const searchparams = useSearchParams();
  const pg = searchparams.get("page") || 1;
  const loc = searchparams.get("loc") || "";
  const jt = searchparams.get("jt") || "";
  const et = searchparams.get("et") || "";
  const q = searchparams.get("q") || "";
  const sal = searchparams.get("sal") || ""; // minsalary

  const [employmentType, setEmploymentType] = useState(et || ""); // 1 is All
  const [jobType, setJobType] = useState(jt || ""); // -1 is All
  const [salary, setSalary] = useState<number>(Number(sal) || 0);
 const  [page, setpage] = useState<number>(Number(pg) || 1);
  const [location, setlocation] = useState(loc);
  const [filtersOpen, setFilterssOpen] = useState<boolean>(true);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    let url = "?";
    if (q) {
      url += "q=" + q + "&";
    }
    if (location) {
      url += "loc=" + location + "&";
    }
    if (jobType) {
      url += "jt=" + jobType + "&";
    }
    if (employmentType) {
      url += "et=" + employmentType + "&";
    }
    if (salary) {
      url += "sal=" + salary + "&";
    }
    url += "page=" + page;
    console.log("url", url);
    router.push(url);
  }

  function handlePageChange(newPage: number) {
    setpage(newPage);
    let url = "?";
    if (q) url += "q=" + q + "&";
    if (location) url += "loc=" + location + "&";
    if (jobType) url += "jt=" + jobType + "&";
    if (employmentType) url += "et=" + employmentType + "&";
    if (salary) url += "sal=" + salary + "&";
    url += "page=" + newPage;
    router.push(url);
  }

  function handelreset(){
   setlocation('');
   setJobType("");
   setEmploymentType("");
   setSalary(0);
   setpage(1);
   router.push(`?q=${q}&page=1`); // navigate krdega agter reseting the url
  }

  return (
    <div>
      <button
        onClick={() => setFilterssOpen((p) => !p)}
        className="text-lg font-semibold flex items-center text-blue-900 gap-2 md:hidden"
      >
        Filter <Funnel size={20} />
      </button>
      {filtersOpen && (
        <div
          className={`p-6 bg-white shadow-lg rounded-md mt-6 flex flex-col gap-4 border ${
            filtersOpen ? "block" : "hidden md:block"
          } border-gray-200 fixed top-15 bottom-0 left-5 z-50 w-[80vw] overflow-y-auto md:overflow-visible md:w-90 md:static md:h-auto`}
        >
          <div className="flex justify-between w-full">
            <div className="flex gap-2 items-center justify-center text-2xl font-medium">
              Filter <Funnel />
            </div>

            <button
              className="md:hidden"
              onClick={() => {
                setFilterssOpen(false);
              }}
            >
              ❌
            </button>
          </div>

          <form className="gap-8 flex flex-col w-full" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-5">
              <Card>
                <div className="flex justify-between w-full items-center">
                  <Text> Location</Text>

                  <input
                    type="text"
                    id="location"
                    placeholder="e.g. Delhi"
                    className="border border-gray-300 rounded px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={location}
                    onChange={(e) => setlocation(e.target.value)}
                  />
                </div>
              </Card>
              <Card>
                <div className="flex justify-between w-full items-center">
                  <Text>Employment Type </Text>
                  <select
                    className="border border-gray-300 px-3 py-2 rounded-lg text-sm dark:bg-zinc-800 dark:text-white "
                    value={employmentType}
                    onChange={(e) => setEmploymentType(e.target.value)}
                  >
                    <option value="">All</option>
                    <option value="FullTime">Full-Time</option>
                    <option value="PartTime">Part-Time</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>
              </Card>

              <Card>
                <div className="flex flex-col gap-2">
                  <Text>Job Type </Text>

                  <RadioGroup.Root
                    name="job type"
                    value={jobType}
                    onValueChange={(val) => setJobType(val)}
                  >
                    <RadioGroup.Item value="">All</RadioGroup.Item>
                    <RadioGroup.Item value="Remote">Remote</RadioGroup.Item>
                    <RadioGroup.Item value="Onsite">On-site</RadioGroup.Item>
                  </RadioGroup.Root>
                </div>
              </Card>

              <Card>
                <Text>Min Package (per annum)</Text>
                <Slider.Root
                  className="relative flex items-center select-none touch-none w-full h-5 mt-3"
                  value={[salary]}
                  min={1}
                  max={20}
                  step={1}
                  onValueChange={(value) => setSalary(value[0])}
                >
                  <Slider.Track className="bg-gray-700 relative grow rounded-full h-[6px]">
                    <Slider.Range className="absolute bg-blue-500 rounded-full h-full" />
                  </Slider.Track>
                  <Slider.Thumb
                    className="block w-5 h-5 bg-white rounded-full shadow-[0_2px_10px] focus:outline-none"
                    aria-label="Minimum Package"
                  />
                </Slider.Root>

                <div className="flex justify-between text-sm mt-1 px-1 text-gray-300">
                  <span className="font-medium">1L</span>
                  <span className="font-medium">20L</span>
                </div>
              </Card>
            </div>
            <div className="flex flex-col gap-4">
              <Button onClick={handelreset}>Clear</Button>
              <Button type="submit" >Apply</Button>
            </div>
            <div className="flex justify-center items-center gap-6 text-black mt-4">
              <button
              type="button"
                disabled={page <= 1}
                onClick={() => handlePageChange(Number(page) - 1)}
                className={`text-lg font-semibold px-4 py-2 border border-gray-300 rounded shadow-xl ${
                  page <= 1
                    ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                    : "bg-white hover:bg-blue-100 hover:text-blue-950"
                }`}
              >
                &laquo; Prev
              </button>

              <span className="text-lg font-bold text-blue-950">
                Page {page}
              </span>

              <button
              type="button"
                disabled={page >= 3}
                onClick={() => handlePageChange(Number(page) + 1)}
                className={`text-lg font-semibold px-4 py-2 border border-gray-300 rounded shadow-xl ${
                  page >= 3
                    ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                    : "bg-white hover:bg-blue-100 hover:text-blue-950"
                }`}
              >
                Next &raquo;
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

// custom componenets k sath onValueChange lgta h
