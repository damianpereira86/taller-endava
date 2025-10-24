export interface CatModel {
  id?: number | undefined;
  name?: string | undefined;
  age?: number | undefined;
  breed?: string | undefined;
  dateJoined?: string | undefined;
  vaccinated?: boolean | undefined;
  temperament?: Array<string> | undefined;
  staffInCharge?: string | undefined;
  isAdopted?: boolean | undefined;
  adopterId?: number | undefined;
}
