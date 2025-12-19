package com.Real_Trust.assignment.controller;

import com.Real_Trust.assignment.Entity.Subscriber;
import com.Real_Trust.assignment.service.SubscriberService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/subscribers")
@CrossOrigin(origins = "*")
public class SubscriberController {

    @Autowired
    private SubscriberService subscriberService;

    @GetMapping
    public List<Subscriber> getAllSubscribers() {
        return subscriberService.getAllSubscribers();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Subscriber> getSubscriberById(@PathVariable Long id) {
        Optional<Subscriber> subscriber = subscriberService.getSubscriberById(id);
        if (subscriber.isPresent()) {
            return new ResponseEntity<>(subscriber.get(), HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @PostMapping
    public ResponseEntity<Subscriber> createSubscriber(@RequestBody Subscriber subscriber) {
        // Check if subscriber with this email already exists
        if (subscriberService.existsByEmail(subscriber.getEmail())) {
            return new ResponseEntity<>(HttpStatus.CONFLICT);
        }
        Subscriber savedSubscriber = subscriberService.saveSubscriber(subscriber);
        return new ResponseEntity<>(savedSubscriber, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Subscriber> updateSubscriber(@PathVariable Long id, @RequestBody Subscriber subscriberDetails) {
        Optional<Subscriber> optionalSubscriber = subscriberService.getSubscriberById(id);
        if (optionalSubscriber.isPresent()) {
            Subscriber subscriber = optionalSubscriber.get();
            subscriber.setEmail(subscriberDetails.getEmail());
            Subscriber updatedSubscriber = subscriberService.saveSubscriber(subscriber);
            return new ResponseEntity<>(updatedSubscriber, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<HttpStatus> deleteSubscriber(@PathVariable Long id) {
        subscriberService.deleteSubscriber(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}