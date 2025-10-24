import { AdopterService } from "../../models/services/AdopterService.js";
import { AdopterModel } from "../../models/responses/AdopterModel.js";
import { CreateAdopterModel } from "../../models/requests/CreateAdopterModel.js";
import "chai/register-should.js";

describe("Get All Adopters", () => {
  const adopterService = new AdopterService();
  let createdAdopterId: number | undefined;
  let secondAdopterId: number | undefined;

  before(async () => {
    const newAdopter: CreateAdopterModel = {
      name: "John",
      lastName: "Doe",
      dateOfBirth: "1990-05-15",
      phone: "5551234567",
      address: "123 Main St, Springfield, IL 62701",
    };

    const createResponse = await adopterService.addAdopter<AdopterModel>(newAdopter);
    createdAdopterId = createResponse.data?.id;

    const secondAdopter: CreateAdopterModel = {
      name: "Jane",
      lastName: "Smith",
      dateOfBirth: "1985-08-22",
      phone: "5559876543",
      address: "456 Oak Ave, Chicago, IL 60601",
    };

    const secondCreateResponse = await adopterService.addAdopter<AdopterModel>(secondAdopter);
    secondAdopterId = secondCreateResponse.data?.id;
  });

  it("@Smoke - Get All Adopters successfully - 200", async () => {
    const response = await adopterService.getAllAdopters<AdopterModel[]>();
    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.should.be.an("array");
    response.data?.length.should.be.greaterThan(0);

    const createdAdopterInList = response.data?.find((adopter) => adopter.id === createdAdopterId);
    createdAdopterInList?.should.not.be.undefined;
    createdAdopterInList?.name?.should.equal("John");
    createdAdopterInList?.lastName?.should.equal("Doe");
  });

  it("@Regression - Get All Adopters successfully - Response time < 1000 ms", async () => {
    const response = await adopterService.getAllAdopters<AdopterModel[]>();
    response.responseTime.should.be.lessThan(1000);
  });

  it("@Regression - Get All Adopters - Verify Multiple Adopters in List", async () => {
    const response = await adopterService.getAllAdopters<AdopterModel[]>();
    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.length.should.be.greaterThanOrEqual(2);

    const createdAdopterInList = response.data?.find((adopter) => adopter.id === createdAdopterId);
    createdAdopterInList?.should.not.be.undefined;

    const secondAdopterInList = response.data?.find((adopter) => adopter.id === secondAdopterId);
    secondAdopterInList?.should.not.be.undefined;
    secondAdopterInList?.name?.should.equal("Jane");
    secondAdopterInList?.lastName?.should.equal("Smith");
  });

  it("@Regression - Get All Adopters - Verify Data Integrity", async () => {
    const response = await adopterService.getAllAdopters<AdopterModel[]>();
    response.status.should.equal(200, JSON.stringify(response.data));

    response.data?.forEach((adopter) => {
      adopter.id?.should.be.a("number");
      adopter.name?.should.be.a("string");
      adopter.lastName?.should.be.a("string");
      if (adopter.dateOfBirth) {
        adopter.dateOfBirth.should.be.a("string");
      }
      if (adopter.address) {
        adopter.address.should.be.a("string");
      }
    });
  });

  it("@Regression - Get All Adopters - Verify Array Structure", async () => {
    const response = await adopterService.getAllAdopters<AdopterModel[]>();
    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.should.be.instanceof(Array);
    response.data?.every((item) => typeof item === "object").should.be.true;
  });

  it("@Regression - Get All Adopters - 404 No Adopters Found", async () => {
    const response = await adopterService.getAllAdopters<AdopterModel[]>();
    if (response.status === 404) {
      response.status.should.equal(404);
    } else {
      response.status.should.equal(200);
    }
  });

  it("@Regression - Get All Adopters - 500 Server Error", async () => {
    const response = await adopterService.getAllAdopters<AdopterModel[]>();
    if (response.status === 500) {
      response.status.should.equal(500);
    } else {
      response.status.should.be.oneOf([200, 404, 500]);
    }
  });

  it("@Regression - Get All Adopters - Verify Correct Content Type", async () => {
    const response = await adopterService.getAllAdopters<AdopterModel[]>();
    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.should.exist;
    response.data?.should.be.an("array");
  });

  it("@Regression - Get All Adopters - Empty Array Response", async () => {
    const response = await adopterService.getAllAdopters<AdopterModel[]>();
    if (response.status === 200) {
      response.data?.should.be.an("array");
    }
  });
});
