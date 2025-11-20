import { Openings , Company, User } from "../../generated/prisma";

export type JobWithCompany = Openings & {company : Company};
export type JobWithCompanyWithJobs = Openings & {company : Company & {jobs : JobWithCompany[]}}

export type CompanyWithOwnerWithJobs = Company & {Owner : User } & {jobs : Openings[]}

export type Param = Promise<{
    id : string,
}>

export type UserWithCompany = User & {company? : Company} | null;
