import { AdopterService } from "../../models/services/AdopterService.js";
import { CreateAdopterModel } from "../../models/requests/CreateAdopterModel.js";
import { AdopterModel } from "../../models/responses/AdopterModel.js";
import "chai/register-should.js";

describe("Add Adopter", () => {
  const adopterService = new AdopterService();

  it("@Smoke - Add Adopter Successfully - 201", async () => {
    const randomPhone = `${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;

    const newAdopter: CreateAdopterModel = {
      name: "John",
      lastName: "Doe",
      dateOfBirth: "1990-05-15T00:00:00Z",
      phone: randomPhone,
      address: "123 Main Street, Springfield",
    };

    const response = await adopterService.addAdopter<AdopterModel>(newAdopter);

    response.status.should.equal(201, JSON.stringify(response.data));
    response.data?.name?.should.equal(newAdopter.name);
    response.data?.lastName?.should.equal(newAdopter.lastName);
    response.data?.dateOfBirth?.should.equal(newAdopter.dateOfBirth);
    response.data?.phone?.should.equal(parseInt(randomPhone.replace("-", "")));
    response.data?.address?.should.equal(newAdopter.address);
    response.data?.id?.should.exist;
  });

  it("@Regression - Add Adopter Successfully - Response time < 1000 ms - 201", async () => {
    const randomPhone = `${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;

    const newAdopter: CreateAdopterModel = {
      name: "Jane",
      lastName: "Smith",
      dateOfBirth: "1985-03-20T00:00:00Z",
      phone: randomPhone,
      address: "456 Oak Avenue, Shelbyville",
    };

    const response = await adopterService.addAdopter<AdopterModel>(newAdopter);
    response.responseTime?.should.be.lessThan(1000);
  });

  it("@Regression - Add Adopter with Minimum Required Fields - 201", async () => {
    const randomPhone = `${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;

    const newAdopter: CreateAdopterModel = {
      name: "Alice",
      lastName: "Johnson",
      dateOfBirth: "1995-07-10T00:00:00Z",
      phone: randomPhone,
      address: "789 Pine Road, Capital City",
    };

    const response = await adopterService.addAdopter<AdopterModel>(newAdopter);

    response.status.should.equal(201, JSON.stringify(response.data));
    response.data?.name?.should.equal(newAdopter.name);
    response.data?.lastName?.should.equal(newAdopter.lastName);
    response.data?.id?.should.exist;
  });

  it("@Regression - Add Adopter with Extended Phone Format (XXX-XXXXX) - 201", async () => {
    const randomPhone = `${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 90000) + 10000}`;

    const newAdopter: CreateAdopterModel = {
      name: "Bob",
      lastName: "Williams",
      dateOfBirth: "1988-12-25T00:00:00Z",
      phone: randomPhone,
      address: "321 Elm Street, Metropolis",
    };

    const response = await adopterService.addAdopter<AdopterModel>(newAdopter);

    response.status.should.equal(201, JSON.stringify(response.data));
    response.data?.phone?.should.equal(parseInt(randomPhone.replace("-", "")));
  });

  it("@Regression - Add Adopter with International Phone Format (+X XXX XXX XXXX) - 201", async () => {
    const newAdopter: CreateAdopterModel = {
      name: "Carlos",
      lastName: "Garcia",
      dateOfBirth: "1992-06-14T00:00:00Z",
      phone: "+1 555 123 4567",
      address: "555 International Boulevard, World City",
    };

    const response = await adopterService.addAdopter<AdopterModel>(newAdopter);

    response.status.should.equal(201, JSON.stringify(response.data));
    response.data?.id?.should.exist;
  });

  it("@Regression - No Name Field - 400", async () => {
    const randomPhone = `${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;

    const response = await adopterService.addAdopter<AdopterModel>({
      lastName: "Doe",
      dateOfBirth: "1990-05-15T00:00:00Z",
      phone: randomPhone,
      address: "123 Main Street, Springfield",
    });

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - No LastName Field - 400", async () => {
    const randomPhone = `${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;

    const response = await adopterService.addAdopter<AdopterModel>({
      name: "John",
      dateOfBirth: "1990-05-15T00:00:00Z",
      phone: randomPhone,
      address: "123 Main Street, Springfield",
    });

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - No DateOfBirth Field - 400", async () => {
    const randomPhone = `${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;

    const response = await adopterService.addAdopter<AdopterModel>({
      name: "John",
      lastName: "Doe",
      phone: randomPhone,
      address: "123 Main Street, Springfield",
    });

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - No Phone Field - 400", async () => {
    const response = await adopterService.addAdopter<AdopterModel>({
      name: "John",
      lastName: "Doe",
      dateOfBirth: "1990-05-15T00:00:00Z",
      address: "123 Main Street, Springfield",
    });

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - No Address Field - 400", async () => {
    const randomPhone = `${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;

    const response = await adopterService.addAdopter<AdopterModel>({
      name: "John",
      lastName: "Doe",
      dateOfBirth: "1990-05-15T00:00:00Z",
      phone: randomPhone,
    });

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Adopter Under 18 Years Old - 400", async () => {
    const randomPhone = `${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;
    const futureDate = new Date();
    futureDate.setFullYear(futureDate.getFullYear() - 17); // Only 17 years old

    const response = await adopterService.addAdopter<AdopterModel>({
      name: "Young",
      lastName: "Person",
      dateOfBirth: futureDate.toISOString(),
      phone: randomPhone,
      address: "123 Main Street, Springfield",
    });

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Duplicate Phone Number - 400", async () => {
    const randomPhone = `${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;

    const newAdopter: CreateAdopterModel = {
      name: "First",
      lastName: "Adopter",
      dateOfBirth: "1990-05-15T00:00:00Z",
      phone: randomPhone,
      address: "123 Main Street, Springfield",
    };

    // Create first adopter
    await adopterService.addAdopter<AdopterModel>(newAdopter);

    // Attempt to create second adopter with same phone
    const response = await adopterService.addAdopter<AdopterModel>(newAdopter);

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Invalid DateOfBirth Format - 400", async () => {
    const randomPhone = `${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;

    const response = await adopterService.addAdopter<AdopterModel>({
      name: "John",
      lastName: "Doe",
      dateOfBirth: "invalid-date",
      phone: randomPhone,
      address: "123 Main Street, Springfield",
    });

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Empty Name Field - 400", async () => {
    const randomPhone = `${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;

    const response = await adopterService.addAdopter<AdopterModel>({
      name: "",
      lastName: "Doe",
      dateOfBirth: "1990-05-15T00:00:00Z",
      phone: randomPhone,
      address: "123 Main Street, Springfield",
    });

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Empty LastName Field - 400", async () => {
    const randomPhone = `${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;

    const response = await adopterService.addAdopter<AdopterModel>({
      name: "John",
      lastName: "",
      dateOfBirth: "1990-05-15T00:00:00Z",
      phone: randomPhone,
      address: "123 Main Street, Springfield",
    });

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Empty Phone Field - 400", async () => {
    const response = await adopterService.addAdopter<AdopterModel>({
      name: "John",
      lastName: "Doe",
      dateOfBirth: "1990-05-15T00:00:00Z",
      phone: "",
      address: "123 Main Street, Springfield",
    });

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Empty Address Field - 400", async () => {
    const randomPhone = `${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;

    const response = await adopterService.addAdopter<AdopterModel>({
      name: "John",
      lastName: "Doe",
      dateOfBirth: "1990-05-15T00:00:00Z",
      phone: randomPhone,
      address: "",
    });

    response.status.should.equal(400, JSON.stringify(response.data));
  });
});
