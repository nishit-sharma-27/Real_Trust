package com.Real_Trust.assignment.controller;

import com.Real_Trust.assignment.Entity.ContactForm;
import com.Real_Trust.assignment.service.ContactFormService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/contact-forms")
@CrossOrigin(origins = "*")
public class ContactFormController {

    @Autowired
    private ContactFormService contactFormService;

    @GetMapping
    public List<ContactForm> getAllContactForms() {
        return contactFormService.getAllContactForms();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ContactForm> getContactFormById(@PathVariable Long id) {
        Optional<ContactForm> contactForm = contactFormService.getContactFormById(id);
        if (contactForm.isPresent()) {
            return new ResponseEntity<>(contactForm.get(), HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @PostMapping
    public ContactForm createContactForm(@RequestBody ContactForm contactForm) {
        return contactFormService.saveContactForm(contactForm);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ContactForm> updateContactForm(@PathVariable Long id, @RequestBody ContactForm contactFormDetails) {
        Optional<ContactForm> optionalContactForm = contactFormService.getContactFormById(id);
        if (optionalContactForm.isPresent()) {
            ContactForm contactForm = optionalContactForm.get();
            contactForm.setFullName(contactFormDetails.getFullName());
            contactForm.setEmail(contactFormDetails.getEmail());
            contactForm.setMobileNumber(contactFormDetails.getMobileNumber());
            contactForm.setCity(contactFormDetails.getCity());
            ContactForm updatedContactForm = contactFormService.saveContactForm(contactForm);
            return new ResponseEntity<>(updatedContactForm, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<HttpStatus> deleteContactForm(@PathVariable Long id) {
        contactFormService.deleteContactForm(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}