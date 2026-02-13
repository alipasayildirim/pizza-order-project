describe("Pizza Order Page", () => {
  beforeEach(() => {
    cy.visit("/order");
  });

  // 1. Inputa metin giren test
  it("allows typing into the order note input", () => {
    const note = "Lütfen zile basmayınız, bebek uyuyor.";
    cy.get('textarea[name="orderNote"]').type(note).should("have.value", note);
  });

  // 2. Birden fazla malzeme seçilebilen test
  it("allows selecting multiple ingredients", () => {
    // Malzemeleri etiket metnine tıklayarak seç
    cy.contains("Pepperoni").click();
    cy.contains("Sosis").click();
    cy.contains("Mısır").click();
    cy.contains("Sucuk").click();

    // Inputların checked olduğunu doğrula (Label içinde input olduğu için)
    cy.contains("label", "Pepperoni")
      .find('input[type="checkbox"]')
      .should("be.checked");
    cy.contains("label", "Sosis")
      .find('input[type="checkbox"]')
      .should("be.checked");
    cy.contains("label", "Mısır")
      .find('input[type="checkbox"]')
      .should("be.checked");
    cy.contains("label", "Sucuk")
      .find('input[type="checkbox"]')
      .should("be.checked");
  });

  // 3. Formu gönderen test
  it("submits the form successfully when all requirements are met", () => {
    // Boyut seç (Label text "M")
    cy.contains("M").click();

    // Hamur seç ("İnce Hamur")
    cy.get('select[name="dough"]').select("İnce Hamur");

    // 4 tane malzeme seç (min 4 required)
    cy.contains("Pepperoni").click();
    cy.contains("Sosis").click();
    cy.contains("Mısır").click();
    cy.contains("Sucuk").click();

    // Sipariş ver butonuna tıkla
    cy.get("button[type='submit']").click();

    // Başarılı sayfasına yönlendiğini doğrula
    cy.url().should("include", "/success");
  });
});
