// Đối tượng Validator
function Validator(options) {
  // Hàm lấy element cha của input theo selector
  function getParent(element, selector) {
    // Kiểm tra element có tồn tại không
    if (!element) return null;

    while (element.parentElement) {
      if (element.parentElement.matches(selector)) {
        return element.parentElement;
      }
      element = element.parentElement;
    }
    return null;
  }

  var selectorRules = {};

  // Hàm thực hiện validate
  function Validate(inputElement, rule) {
    // Kiểm tra inputElement có tồn tại không
    if (!inputElement) return false;

    var parentElement = getParent(inputElement, options.formGroupSelector);
    // Kiểm tra parentElement có tồn tại không
    if (!parentElement) return false;

    var errorElement = parentElement.querySelector(".form-message");
    var rules = selectorRules[rule.selector];
    var errorMessage;

    for (var i = 0; i < rules.length; ++i) {
      switch (inputElement.type) {
        case "radio":
        case "checkbox":
          var checkedInput = formElement.querySelector(
            rule.selector + ":checked"
          );
          errorMessage = rules[i](checkedInput ? checkedInput.value : "");
          break;
        default:
          errorMessage = rules[i](inputElement.value);
      }
      if (errorMessage) break;
    }

    if (errorMessage) {
      if (errorElement) {
        errorElement.innerText = errorMessage;
      }
      parentElement.classList.add("invalid");
      return false;
    } else {
      if (errorElement) {
        errorElement.innerText = "";
      }
      parentElement.classList.remove("invalid");
      return true;
    }
  }

  // Lấy element của form
  var formElement = document.querySelector(options.form);
  if (formElement) {
    formElement.onsubmit = function (e) {
      e.preventDefault();
      var isFormValid = true;

      // Lặp qua từng rule và validate
      options.rules.forEach(function (rule) {
        var inputElement = formElement.querySelector(rule.selector);
        var isValid = Validate(inputElement, rule);
        if (!isValid) {
          isFormValid = false;
        }
      });

      if (isFormValid) {
        if (typeof options.onSubmit === "function") {
          var enabledInputs = formElement.querySelectorAll(
            "[name]:not([disabled])"
          );
          var formValues = Array.from(enabledInputs).reduce(function (
            values,
            input
          ) {
            switch (input.type) {
              case "radio":
                var checkedRadio = formElement.querySelector(
                  'input[name="' + input.name + '"]:checked'
                );
                values[input.name] = checkedRadio ? checkedRadio.value : "";
                break;
              case "checkbox":
                if (!Array.isArray(values[input.name])) {
                  values[input.name] = [];
                }
                if (input.checked) {
                  values[input.name].push(input.value);
                }
                break;
              case "file":
                values[input.name] = input.files;
                break;
              default:
                values[input.name] = input.value;
            }
            return values;
          },
          {});
          var getSelectedText = (id, defaultText) => {
            var text = document.querySelector(
              `#${id} option:checked`
            ).textContent;
            return text !== defaultText ? text : "";
          };

          formValues.provinceText = getSelectedText(
            "province",
            "---Chọn Tỉnh/TP---"
          );
          formValues.districtText = getSelectedText(
            "district",
            "---Chọn Quận/Huyện---"
          );
          formValues.wardText = getSelectedText("ward", "---Chọn Phường/Xã---");
          options.onSubmit(formValues);
        } else {
          formElement.submit();
        }
      }
    };

    // Lặp qua mỗi rule và gán sự kiện
    options.rules.forEach(function (rule) {
      if (Array.isArray(selectorRules[rule.selector])) {
        selectorRules[rule.selector].push(rule.test);
      } else {
        selectorRules[rule.selector] = [rule.test];
      }

      var inputElements = formElement.querySelectorAll(rule.selector);
      Array.from(inputElements).forEach(function (inputElement) {
        inputElement.onblur = function () {
          Validate(inputElement, rule);
        };

        inputElement.oninput = function () {
          var parentElement = getParent(
            inputElement,
            options.formGroupSelector
          );
          if (parentElement) {
            var errorElement = parentElement.querySelector(".form-message");
            if (errorElement) {
              errorElement.innerText = "";
            }
            parentElement.classList.remove("invalid");
          }
        };
      });
    });
  }
}

// Event listener cho birthday field
document.addEventListener("DOMContentLoaded", function () {
  var birthdayElement = document.getElementById("birthday");
  if (birthdayElement) {
    birthdayElement.addEventListener("change", function () {
      var selectedDate = new Date(this.value);
      var todayDate = new Date();

      if (selectedDate > todayDate) {
        var birthdayFormGroup = this.closest(".form-group");
        if (birthdayFormGroup) {
          var birthdayErrorElement =
            birthdayFormGroup.querySelector(".form-message");
          if (birthdayErrorElement) {
            birthdayErrorElement.innerText =
              "Năm sinh không được lớn hơn năm hiện tại";
          }
          birthdayFormGroup.classList.add("invalid");
        }
        this.value = "";
        var ageElement = document.getElementById("age");
        if (ageElement) {
          ageElement.value = "";
        }
        return;
      }

      var birthDate = new Date(this.value);
      let age = todayDate.getFullYear() - birthDate.getFullYear();

      var ageElement = document.getElementById("age");
      if (ageElement) {
        ageElement.value = age;
        var ageFormGroup = ageElement.closest(".form-group");
        if (ageFormGroup) {
          var ageErrorElement = ageFormGroup.querySelector(".form-message");
          if (ageErrorElement) {
            ageErrorElement.innerText = "";
          }
          ageFormGroup.classList.remove("invalid");
        }
      }
    });
  }

  var ageElement = document.getElementById("age");
  if (ageElement) {
    ageElement.addEventListener("focus", function () {
      var birthdayValue = document.getElementById("birthday").value;
      if (!birthdayValue) {
        var ageFormGroup = this.closest(".form-group");
        if (ageFormGroup) {
          var ageErrorElement = ageFormGroup.querySelector(".form-message");
          if (ageErrorElement) {
            ageErrorElement.innerText = "Vui lòng chọn ngày sinh trước";
          }
          ageFormGroup.classList.add("invalid");
        }
        this.blur();
      }
    });
  }
});

document
  .getElementById("avatar-upload")
  .addEventListener("change", function (e) {
    var file = e.target.files[0];
    if (file) {
      var reader = new FileReader();
      reader.onload = function (e) {
        document.getElementById("avatarPreview").src = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  });

// API cho tỉnh thành, quận huyện, xã
document.addEventListener("DOMContentLoaded", function () {
  const provinceSelect = document.getElementById("province");
  const districtSelect = document.getElementById("district");
  const wardSelect = document.getElementById("ward");

  // API endpoints
  const API_BASE = "https://esgoo.net/api-tinhthanh";
  const PROVINCE_API = `${API_BASE}/1/0.htm`;
  const DISTRICT_API = `${API_BASE}/2/`; // + province_id + .htm
  const WARD_API = `${API_BASE}/3/`; // + district_id + .htm

  // Hàm reset select
  function resetSelect(selectElement, defaultText) {
    selectElement.innerHTML = `<option value="">${defaultText}</option>`;
  }

  // Hàm khóa/mở khóa select
  function toggleSelectState(selectElement, disabled) {
    selectElement.disabled = disabled;
    if (disabled) {
      selectElement.style.backgroundColor = "#f5f5f5";
      selectElement.style.color = "#999";
      selectElement.style.cursor = "not-allowed";
    } else {
      selectElement.style.backgroundColor = "";
      selectElement.style.color = "";
      selectElement.style.cursor = "";
    }
  }

  // Hàm load provinces
  async function loadProvinces() {
    try {
      const response = await fetch(PROVINCE_API);
      const data = await response.json();

      if (data.error === 0) {
        resetSelect(provinceSelect, "---Chọn Tỉnh/TP---");

        data.data.forEach((province) => {
          const option = document.createElement("option");
          option.value = province.id;
          option.textContent = province.name;
          provinceSelect.appendChild(option);
        });

        // Mở khóa tỉnh thành, khóa quận huyện và phường xã
        toggleSelectState(provinceSelect, false);
        toggleSelectState(districtSelect, true);
        toggleSelectState(wardSelect, true);
      }
    } catch (error) {
      console.error("Lỗi khi tải danh sách tỉnh thành:", error);
    }
  }

  // Hàm load districts
  async function loadDistricts(provinceId) {
    try {
      const response = await fetch(`${DISTRICT_API}${provinceId}.htm`);
      const data = await response.json();

      if (data.error === 0) {
        resetSelect(districtSelect, "---Chọn Quận/Huyện---");
        resetSelect(wardSelect, "---Chọn Phường/Xã---");

        data.data.forEach((district) => {
          const option = document.createElement("option");
          option.value = district.id;
          option.textContent = district.name;
          districtSelect.appendChild(option);
        });

        // Mở khóa quận huyện, khóa phường xã
        toggleSelectState(districtSelect, false);
        toggleSelectState(wardSelect, true);
      }
    } catch (error) {
      console.error("Lỗi khi tải danh sách quận huyện:", error);
    }
  }

  // Hàm load wards
  async function loadWards(districtId) {
    try {
      const response = await fetch(`${WARD_API}${districtId}.htm`);
      const data = await response.json();

      if (data.error === 0) {
        resetSelect(wardSelect, "---Chọn Phường/Xã---");

        data.data.forEach((ward) => {
          const option = document.createElement("option");
          option.value = ward.id;
          option.textContent = ward.name;
          wardSelect.appendChild(option);
        });

        // Mở khóa phường xã
        toggleSelectState(wardSelect, false);
      }
    } catch (error) {
      console.error("Lỗi khi tải danh sách phường xã:", error);
    }
  }

  // Event listeners
  provinceSelect.addEventListener("change", function () {
    const provinceId = this.value;

    if (provinceId) {
      loadDistricts(provinceId);
    } else {
      resetSelect(districtSelect, "---Chọn Quận/Huyện---");
      resetSelect(wardSelect, "---Chọn Phường/Xã---");
      toggleSelectState(districtSelect, true);
      toggleSelectState(wardSelect, true);
    }
  });

  districtSelect.addEventListener("change", function () {
    const districtId = this.value;

    if (districtId) {
      loadWards(districtId);
    } else {
      resetSelect(wardSelect, "---Chọn Phường/Xã---");
      toggleSelectState(wardSelect, true);
    }
  });

  // Khởi tạo trạng thái ban đầu - tất cả đều bị khóa
  toggleSelectState(provinceSelect, true);
  toggleSelectState(districtSelect, true);
  toggleSelectState(wardSelect, true);

  // Load provinces khi trang được tải
  loadProvinces();
});

// Hàm helper để lấy text của option được chọn (dùng khi submit form)
function getSelectedText(selectId) {
  const select = document.getElementById(selectId);
  const selectedOption = select.options[select.selectedIndex];
  return selectedOption ? selectedOption.text : "";
}

// Hàm lấy địa chỉ đầy đủ
function getFullAddress() {
  const province = getSelectedText("province");
  const district = getSelectedText("district");
  const ward = getSelectedText("ward");
  const address = document.getElementById("address").value;

  const addressParts = [address, ward, district, province].filter(
    (part) =>
      part &&
      part !== "---Chọn Tỉnh/TP---" &&
      part !== "---Chọn Quận/Huyện---" &&
      part !== "---Chọn Phường/Xã---"
  );

  return addressParts.join(", ");
}

//Định nghĩa các rules
Validator.isRequired = function (selector, message) {
  return {
    selector,
    test: function (value) {
      return value ? undefined : message || "Vui lòng nhập trường này";
    },
  };
};

Validator.isEmail = function (selector, message) {
  return {
    selector,
    test: function (value) {
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(value)
        ? undefined
        : message || "Trường này phải là email";
    },
  };
};

Validator.isPhoneNumber = function (selector, message) {
  return {
    selector,
    test: function (value) {
      var phoneRegex = /^(0|\+84|84)(3|5|7|8|9)[0-9]{8}$/;
      return phoneRegex.test(value.trim())
        ? undefined
        : message || "Số điện thoại không hợp lệ hoặc không đủ 10 số.";
    },
  };
};

Validator.minLength = function (selector, min) {
  return {
    selector,
    test: function (value) {
      return value.length >= min
        ? undefined
        : `Vui lòng nhập tối thiểu ${min} ký tự`;
    },
  };
};

Validator.isConfirmed = function (selector, getConfirmValue, message) {
  return {
    selector,
    test: function (value) {
      return value === getConfirmValue()
        ? undefined
        : message || "Giá trị nhập vào không chính xác";
    },
  };
};
