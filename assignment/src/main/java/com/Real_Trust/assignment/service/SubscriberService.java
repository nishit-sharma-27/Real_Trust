package com.Real_Trust.assignment.service;

import com.Real_Trust.assignment.repository.SubscriberRepository;
import com.Real_Trust.assignment.Entity.Subscriber;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SubscriberService {

    @Autowired
    private SubscriberRepository subscriberRepository;

    public List<Subscriber> getAllSubscribers() {
        return subscriberRepository.findAll();
    }

    public Optional<Subscriber> getSubscriberById(Long id) {
        return subscriberRepository.findById(id);
    }

    public Subscriber saveSubscriber(Subscriber subscriber) {
        return subscriberRepository.save(subscriber);
    }

    public void deleteSubscriber(Long id) {
        subscriberRepository.deleteById(id);
    }

    public boolean existsByEmail(String email) {
        return subscriberRepository.existsByEmail(email);
    }
}