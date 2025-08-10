function Validator(formSelector) {
  var formRules = {};
  var getParentElement = function (element, selector) {
    while (element.parentElement) {
      if (element.parentElement.matches(selector)) {
        return element.parentElement;
      }
      element = element.parentElement;
    }
  };
  var validatorRules = {
    required: function (value) {
      return value ? undefined : "Vui lòng nhập trường này";
    },
    email: function (value) {
      var regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
      return regex.test(value) ? undefined : "Trường này phải là email";
    },
    min: function (min) {
      return function (value) {
        return value.length >= min
          ? undefined
          : `Vui lòng nhập tối thiểu ${min} ký tự`;
      };
    },
  };

  //Lấy ra element trong DOM theo `formSelector`
  var formElement = document.querySelector(formSelector);
  //Chỉ xử lí khi có element trong DOM
  if (formElement) {
    var inputs = formElement.querySelectorAll("[name][rules]");
    for (var input of inputs) {
      //Lấy ra các rules của input
      var rules = input.getAttribute("rules").split("|");
      for (var rule of rules) {
        var isRuleHasValue = rule.includes(":");
        var ruleInfo = isRuleHasValue ? rule.split(":") : [rule];
        var ruleName = ruleInfo[0];
        var ruleValue = ruleInfo[1];
        var ruleFunc = validatorRules[ruleName];
        if (isRuleHasValue) {
          ruleFunc = validatorRules[ruleName](ruleValue);
        } else {
          ruleFunc = validatorRules[ruleName];
        }
        if (Array.isArray(formRules[input.name])) {
          formRules[input.name].push(ruleFunc);
        } else {
          formRules[input.name] = [ruleFunc];
        }
      }

      //Lắng nghe sự kiện để validate
      input.onblur = handleValidate;
      input.oninput = handleClearError;

      //Hàm thực hiện validate
      function handleValidate(event) {
        var rules = formRules[event.target.name];
        var errorMessage;
        for (var rule of rules) {
          errorMessage = rule(event.target.value);
          if (errorMessage) {
            var isFormGroup = getParentElement(event.target, ".form-group");
            if (isFormGroup) {
              isFormGroup.classList.add("invalid");
            }
          } else {
            var isFormGroup = getParentElement(event.target, ".form-group");
            if (isFormGroup) {
              isFormGroup.classList.remove("invalid");
            }
          }
        }
        var errorElement =
          event.target.parentElement.querySelector(".form-message");

        if (errorElement) {
          errorElement.innerText = errorMessage || "";
        }
      }

      function handleClearError(event) {
        var isFormGroup = getParentElement(event.target, ".form-group");
        if (isFormGroup) {
          isFormGroup.classList.remove("invalid");
        }
        var errorElement =
          event.target.parentElement.querySelector(".form-message");
        if (errorElement) {
          errorElement.innerText = "";
        }
      }

      formElement.onsubmit = function (event) {
        event.preventDefault();
        var isValid = true;
        for (var input of inputs) {
          var rules = formRules[input.name];
          var errorMessage;
          for (var rule of rules) {
            errorMessage = rule(input.value);
            if (errorMessage) {
              isValid = false;
              var isFormGroup = getParentElement(input, ".form-group");
              if (isFormGroup) {
                isFormGroup.classList.add("invalid");
              }
            } else {
              var isFormGroup = getParentElement(input, ".form-group");
              if (isFormGroup) {
                isFormGroup.classList.remove("invalid");
              }
            }
          }
          var errorElement =
            input.parentElement.querySelector(".form-message");
          if (errorElement) {
            errorElement.innerText = errorMessage || "";
          }
        }

        if (isValid) {
          formElement.submit();
        }
      };
    }
  }
}
