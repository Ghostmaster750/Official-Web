// Company details. Change them here and the whole site follows.
export const site = {
  url: "https://www.sjimpexllp.com",
  name: "SJ IMPEX LLP",
  person: "Dev Mehta",
  phone: "+91 97693 54250",
  tel: "+919769354250",
  whatsapp: "919769354250",
  email: "dev@sjimpexllp.com",
  address: ["Shop No. 2 & 3, Ground Floor, Peddar House", "Proctor Road, Grant Road East", "Mumbai 400007, India"],
  hours: "Monday to Saturday, 10 am to 6 pm",
  map: "https://www.google.com/maps/search/?api=1&query=Peddar+House+Proctor+Road+Grant+Road+East+Mumbai+400007",
  // Enquiries are emailed to this address by formsubmit.co. The first one asks you to confirm the address.
  form: "https://formsubmit.co/dev@sjimpexllp.com",
};

export const waLink = (text) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
