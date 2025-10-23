/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.atividade.filmes.services;

import com.atividade.filmes.model.Analise;
import com.atividade.filmes.repositories.AnaliseRepository;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 *
 * @author ThinkPad
 */
@Service
public class AnaliseService {

    @Autowired
    private AnaliseRepository analiseRepository;

    public List<Analise> listarAnalises() {
        return analiseRepository.findAll();
    }

    public Analise adicionarAnalise(Analise analise) {
        return analiseRepository.save(analise);
    }
}
